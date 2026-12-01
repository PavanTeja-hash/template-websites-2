@echo off
cd /d "%~dp0public"
start "" http://localhost:8041
python -m http.server 8041
