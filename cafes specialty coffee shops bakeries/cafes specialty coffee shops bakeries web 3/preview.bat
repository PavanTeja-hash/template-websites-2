@echo off
echo Serving public/ at http://localhost:8034
python -m http.server 8034 -d "%~dp0public"
