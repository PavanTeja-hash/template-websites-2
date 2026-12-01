@echo off
cd /d "%~dp0public"
start "" http://localhost:8036
python -m http.server 8036
