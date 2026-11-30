@echo off
cd /d "%~dp0public"
start "" http://localhost:8026
python -m http.server 8026
