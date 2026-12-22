<#
.SYNOPSIS
  一键部署 Remotion AI 视频剪辑技能与完整生产工作区（支持任意盘符/U盘，不占系统盘，自动同步全 Agent Skill）
.EXAMPLE
  .\install.ps1 -WorkspaceDir "D:\remotion-workspace"
  .\install.ps1 -WorkspaceDir "J:\remotion-workspace" -SkipNpmInstall
#>
param(
  [string]$WorkspaceDir = "D:\remotion-workspace",
  [switch]$SkipNpmInstall
)

$ErrorActionPreference = "Stop"
$repoRoot = $PSScriptRoot

Write-Host "====================================================" -ForegroundColor Cyan
Write-Host "  Remotion AI Video Skill & Studio 一键安装程序" -ForegroundColor Cyan
Write-Host "====================================================" -ForegroundColor Cyan

# 1. 基础环境检测
foreach ($cmd in @("node", "npm", "ffmpeg")) {
  if (-not (Get-Command $cmd -ErrorAction SilentlyContinue)) {
    Write-Warning "未检测到命令 '$cmd'，请确保已安装并加入 PATH（Node.js 18+ 与 FFmpeg 为必需依赖）。"
  } else {
    Write-Host "[OK] 检测到 $cmd" -ForegroundColor Green
  }
}

# 2. 部署工作区文件（保留已有 .env 与 out/ 成品不覆盖）
Write-Host "`n[1/4] 部署工作区到: $WorkspaceDir" -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path $WorkspaceDir, "$WorkspaceDir\.tmp", "$WorkspaceDir\out", "$WorkspaceDir\public\broll" | Out-Null

$wsSrc = Join-Path $repoRoot "workspace"
Get-ChildItem $wsSrc | ForEach-Object {
  $dst = Join-Path $WorkspaceDir $_.Name
  Copy-Item $_.FullName $dst -Recurse -Force
}

$envFile = Join-Path $WorkspaceDir ".env"
$envExample = Join-Path $WorkspaceDir ".env.example"
if (-not (Test-Path $envFile) -and (Test-Path $envExample)) {
  Copy-Item $envExample $envFile
  Write-Host "[提示] 已生成 $envFile，请填入你的 Pexels / Pixabay 免费 API Key 以启用实拍 B-roll 自动拉取。" -ForegroundColor DarkYellow
}

# 3. 安装全局 Agent Skill 并自动替换工作区路径
$agentSkillDst = Join-Path $HOME ".agents\skills\remotion"
Write-Host "`n[2/4] 安装全局 Skill 到: $agentSkillDst" -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path $agentSkillDst | Out-Null
Copy-Item (Join-Path $repoRoot "skill\*") $agentSkillDst -Recurse -Force

# 将 SKILL.md 中的默认路径替换为当前部署的 WorkspaceDir
$skillMdPath = Join-Path $agentSkillDst "SKILL.md"
$mdContent = Get-Content $skillMdPath -Raw -Encoding UTF8
$mdContent = $mdContent.Replace("J:\remotion-workspace", $WorkspaceDir)
Set-Content -Path $skillMdPath -Value $mdContent -Encoding UTF8

# 4. 自动为 Claude Code / Codex 创建目录联接（单源同步，Antigravity 直接读取 ~/.agents/skills）
Write-Host "`n[3/4] 同步 Skill 给本机其他 Agent（Claude Code / Codex）" -ForegroundColor Yellow
$otherRoots = @(
  (Join-Path $HOME ".claude\skills"),
  (Join-Path $HOME ".codex\skills")
)
foreach ($root in $otherRoots) {
  if (Test-Path $root) {
    $linkPath = Join-Path $root "remotion"
    if (-not (Test-Path -LiteralPath $linkPath)) {
      New-Item -ItemType Junction -Path $linkPath -Target $agentSkillDst | Out-Null
      Write-Host "[OK] 已创建联接: $linkPath -> $agentSkillDst" -ForegroundColor Green
    } else {
      Write-Host "[跳过] 已存在: $linkPath" -ForegroundColor Gray
    }
  }
}

# 5. 安装 Remotion 依赖（缓存重定向至工作区 .tmp，零占用系统盘）
if (-not $SkipNpmInstall) {
  Write-Host "`n[4/4] 安装 Remotion 依赖（精确锁版本，npm 缓存指向工作区 .tmp）..." -ForegroundColor Yellow
  $env:TEMP = Join-Path $WorkspaceDir ".tmp"
  $env:TMP = Join-Path $WorkspaceDir ".tmp"
  Push-Location $WorkspaceDir
  try {
    npm ci --cache (Join-Path $WorkspaceDir ".tmp\npm-cache")
    if ($LASTEXITCODE -ne 0) {
      npm install --cache (Join-Path $WorkspaceDir ".tmp\npm-cache")
    }
    npx remotion versions
    npm run typecheck
  } finally {
    Pop-Location
  }
} else {
  Write-Host "`n[4/4] 已按参数跳过 npm 依赖安装（稍后可在工作区执行 npm install）。" -ForegroundColor Gray
}

Write-Host "`n====================================================" -ForegroundColor Green
Write-Host "  部署全部完成！" -ForegroundColor Green
Write-Host "  工作区路径 : $WorkspaceDir" -ForegroundColor Green
Write-Host "  全局 Skill : $agentSkillDst" -ForegroundColor Green
Write-Host "  预览方式   : 双击 $WorkspaceDir\一键打开Remotion预览窗口.bat" -ForegroundColor Green
Write-Host "====================================================" -ForegroundColor Green
