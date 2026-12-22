<#
.SYNOPSIS
  一键预处理本地视频素材：人声降噪 + 响度均衡 (-16 LUFS) + 无损去冗余码率 (CRF 20) + 4 档智能画质修复/调色预设
  （自适应当前工作区目录，无盘符硬编码）
.EXAMPLE
  .\scripts\prep_media.ps1 -InputFile "C:\Videos\demo.mp4" -OutName "demo_clean.mp4" -Grade warm
  .\scripts\prep_media.ps1 -InputFile "C:\Videos\demo.mp4" -OutName "demo_clean.mp4" -Grade warm -PreviewOnly
#>
param(
  [Parameter(Mandatory=$true)][string]$InputFile,
  [Parameter(Mandatory=$true)][string]$OutName,
  [string]$SubDir = "media",
  [ValidateSet("none", "clean", "bright", "warm", "cinematic")]
  [string]$Grade = "none",
  [switch]$PreviewOnly,
  [double]$PreviewSec = 3.0
)

$workspaceRoot = Split-Path -Parent $PSScriptRoot

$vfMap = @{
  none      = ""
  clean     = "hqdn3d=1.2:1.2:3:3,eq=contrast=1.06:brightness=0.02:saturation=1.06,unsharp=5:5:0.45:3:3:0.0"
  bright    = "hqdn3d=2.0:1.8:4:4,eq=contrast=1.08:brightness=0.06:gamma=1.14:saturation=1.08,unsharp=5:5:0.5:3:3:0.0"
  warm      = "hqdn3d=1.4:1.4:3:3,eq=contrast=1.05:brightness=0.03:gamma=1.06:saturation=1.07,colorbalance=rs=0.02:gs=0.01:bs=-0.02:rm=0.03:gm=0.01:bm=-0.02,unsharp=5:5:0.45:3:3:0.0"
  cinematic = "hqdn3d=1.2:1.2:3:3,eq=contrast=1.10:brightness=0.01:saturation=1.04,colorbalance=rs=-0.03:gs=0.0:bs=0.04:rh=0.03:gh=0.01:bh=-0.02,vignette=PI/6,unsharp=5:5:0.4:3:3:0.0"
}

$vf = $vfMap[$Grade]

if ($PreviewOnly) {
  $prevDir = Join-Path $workspaceRoot "out\grade_preview"
  New-Item -ItemType Directory -Force -Path $prevDir | Out-Null
  $baseName = [System.IO.Path]::GetFileNameWithoutExtension($OutName)
  $prevImg = Join-Path $prevDir ("{0}_compare_{1}.jpg" -f $baseName, $Grade)

  if ([string]::IsNullOrEmpty($vf)) {
    ffmpeg -y -v error -ss $PreviewSec -i $InputFile -frames:v 1 -q:v 2 $prevImg
  } else {
    $fc = "[0:v]split=2[orig][proc];[proc]$vf[graded];[orig][graded]hstack=inputs=2"
    ffmpeg -y -v error -ss $PreviewSec -i $InputFile -filter_complex $fc -frames:v 1 -q:v 2 $prevImg
  }
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  Write-Host ("[prep_media] Preview ready (Left=Original | Right={0}): {1}" -f $Grade, $prevImg)
  exit 0
}

$pubDir = Join-Path (Join-Path $workspaceRoot "public") $SubDir
New-Item -ItemType Directory -Force -Path $pubDir | Out-Null
$outPath = Join-Path $pubDir $OutName

Write-Host ("[prep_media] Processing (Grade={0}): {1} -> {2}" -f $Grade, $InputFile, $outPath)

$ffArgs = @("-y", "-v", "error", "-i", $InputFile)
if (-not [string]::IsNullOrEmpty($vf)) {
  $ffArgs += @("-vf", $vf)
}
$ffArgs += @(
  "-c:v", "libx264", "-crf", "20", "-preset", "fast", "-pix_fmt", "yuv420p",
  "-af", "highpass=f=85,lowpass=f=11000,afftdn=nf=-25,loudnorm=I=-16:TP=-1.5:LRA=11",
  "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
  $outPath
)

& ffmpeg @ffArgs
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$info = Get-Item $outPath
Write-Host ("[prep_media] Done: {0} ({1:N2} MB) | staticFile('{2}/{3}')" -f $info.FullName, ($info.Length/1MB), $SubDir, $OutName)
ffprobe -v error -show_entries format=duration:stream=codec_type,width,height,r_frame_rate -of default=noprint_wrappers=1 $outPath
