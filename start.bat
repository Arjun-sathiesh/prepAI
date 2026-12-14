@echo off
title PrepAI Platform (Backend + Frontend)
cd /d "%~dp0"
echo =======================================================
echo Starting PrepAI: Backend (:5000) and Frontend (:3000)...
echo Opening your browser at: http://localhost:3000/
echo =======================================================
start "" "http://localhost:3000/"
node start.js
pause
