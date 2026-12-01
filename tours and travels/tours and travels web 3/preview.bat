@echo off
cd /d "%~dp0public"
start "" http://localhost:8045
python -m http.server 8045
