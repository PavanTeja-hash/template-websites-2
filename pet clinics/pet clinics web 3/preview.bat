@echo off
cd /d "%~dp0public"
start "" http://localhost:8039
python -m http.server 8039
