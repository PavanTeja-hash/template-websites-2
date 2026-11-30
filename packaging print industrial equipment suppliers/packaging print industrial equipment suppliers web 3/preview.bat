@echo off
cd /d "%~dp0public"
start "" http://localhost:8027
python -m http.server 8027
