@echo off
echo Serving public/ at http://localhost:8032
python -m http.server 8032 -d "%~dp0public"
