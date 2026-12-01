@echo off
title ClickMyCar v01 - sharing
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Get it from https://nodejs.org then double-click this again. & pause & exit /b)
node share.js
pause
