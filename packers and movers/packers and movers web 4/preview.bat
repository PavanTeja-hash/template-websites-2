@echo off
echo Serving public/ at http://localhost:8033
python -m http.server 8033 -d "%~dp0public"
