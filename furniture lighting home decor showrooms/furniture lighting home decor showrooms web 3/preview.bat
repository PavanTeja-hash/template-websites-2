@echo off
echo Serving public/ at http://localhost:8035
python -m http.server 8035 -d "%~dp0public"
