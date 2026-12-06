@echo off
cd /d "%~dp0"
python "%~dp0launch.py" --stop
if errorlevel 1 pause
