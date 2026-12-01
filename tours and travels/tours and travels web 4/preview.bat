@echo off
cd /d "%~dp0public"
start "" http://localhost:8044
python -m http.server 8044
