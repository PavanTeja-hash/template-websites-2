@echo off
cd /d "%~dp0public"
start "" http://localhost:8043
python -m http.server 8043
