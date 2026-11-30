@echo off
cd /d "%~dp0public"
start "" http://localhost:8028
python -m http.server 8028
