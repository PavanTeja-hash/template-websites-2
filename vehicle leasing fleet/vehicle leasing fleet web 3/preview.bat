@echo off
cd /d "%~dp0public"
start "" http://localhost:8037
python -m http.server 8037
