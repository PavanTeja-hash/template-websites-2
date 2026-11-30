@echo off
cd /d "%~dp0public"
start "" http://localhost:8029
python -m http.server 8029
