@echo off
cd /d "%~dp0public"
start "" http://localhost:8038
python -m http.server 8038
