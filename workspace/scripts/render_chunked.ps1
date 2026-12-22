<#
.SYNOPSIS
  Remotion 长视频自动分片断点续传渲染 + FFmpeg 无损拼接脚本（自适应工作区目录，临时文件不占系统盘）
.EXAMPLE
  .\scripts\render_chunked.ps1 -Composition "TplCreamBoard" -OutFile "out/final.mp4" -TotalFrames 1200 -ChunkSize 1000
#>
param(
  [Parameter(Mandatory=$true)][string]$Composition,
  [Parameter(Mandatory=$true)][string]$OutFile,
  [Parameter(Mandatory=$true)][int]$TotalFrames,
  [int]$ChunkSize = 1000,
  [int]$Concurrency = 6,
  [int]$Crf = 18,
  [int]$TimeoutMs = 150000,
  [switch]$SkipBundle
)

$workspaceRoot = Split-Path -Parent $PSScriptRoot
$tmpRoot = Join-Path $workspaceRoot ".tmp"
New-Item -ItemType Directory -Force -Path $tmpRoot, (Join-Path $workspaceRoot "out") | Out-Null

$env:TEMP = $tmpRoot
$env:TMP = $tmpRoot
Set-Location $workspaceRoot

$bundleDir = ".tmp/bundle_$Composition"
$chunkDir = Join-Path $tmpRoot "chunks_$Composition"
New-Item -ItemType Directory -Force -Path $chunkDir | Out-Null

if (-not $SkipBundle -or -not (Test-Path "$bundleDir\index.html")) {
  Write-Host "[render_chunked] Bundling once -> $bundleDir"
  npx remotion bundle src/index.ts --out-dir=$bundleDir
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} else {
  Write-Host "[render_chunked] Reusing existing bundle -> $bundleDir"
}

$concatLines = @()
$idx = 1
for ($start = 0; $start -lt $TotalFrames; $start += $ChunkSize) {
  $end = [math]::Min($start + $ChunkSize - 1, $TotalFrames - 1)
  $chunkFile = Join-Path $chunkDir ("chunk_{0:D3}.mp4" -f $idx)
  $needRender = $true

  if (Test-Path $chunkFile) {
    $dur = [double](ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $chunkFile 2>$null)
    if ($dur -gt 1.0) {
      Write-Host ("[render_chunked] Skip existing chunk {0} ({1:N2}s)" -f $idx, $dur)
      $needRender = $false
    }
  }

  if ($needRender) {
    Write-Host ("[render_chunked] Rendering chunk {0} (frames {1}-{2})" -f $idx, $start, $end)
    npx remotion render $bundleDir $Composition $chunkFile --frames="$start-$end" --concurrency=$Concurrency --crf=$Crf --jpeg-quality=85 --timeout=$TimeoutMs
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  }

  $concatLines += ("file 'chunk_{0:D3}.mp4'" -f $idx)
  $idx++
}

$listFile = Join-Path $chunkDir "concat.txt"
$concatLines | Set-Content -Path $listFile -Encoding ASCII

Write-Host "[render_chunked] Concatenating chunks -> $OutFile"
ffmpeg -y -v error -f concat -safe 0 -i $listFile -c copy -movflags +faststart $OutFile
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$outItem = Get-Item $OutFile
Write-Host ("[render_chunked] Final MP4 ready: {0} ({1:N2} MB)" -f $outItem.FullName, ($outItem.Length/1MB))
ffprobe -v error -show_entries format=duration,bit_rate:stream=codec_type,codec_name,width,height,r_frame_rate -of default=noprint_wrappers=1 $OutFile
