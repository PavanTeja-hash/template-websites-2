@echo off
cd /d "%~dp0public"
start "" http://localhost:8040
python -m http.server 8040
