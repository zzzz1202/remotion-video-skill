@echo off
chcp 65001 >nul
title Remotion Studio 实时预览窗口
set "ROOT_DIR=%~dp0"
if "%ROOT_DIR:~-1%"=="\" set "ROOT_DIR=%ROOT_DIR:~0,-1%"
if not exist "%ROOT_DIR%\.tmp" mkdir "%ROOT_DIR%\.tmp"
set "TEMP=%ROOT_DIR%\.tmp"
set "TMP=%ROOT_DIR%\.tmp"
cd /d "%ROOT_DIR%"
echo 正在启动 Remotion Studio (端口 3321)，启动完成后将自动打开浏览器...
echo 提示：修改代码后页面会自动热更新，按 Ctrl+C 可关闭预览服务。
npx remotion studio --port 3321
pause
