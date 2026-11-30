@echo off
cd /d "%~dp0public"
start "" http://localhost:8031
python -m http.server 8031
