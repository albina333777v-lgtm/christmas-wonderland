@echo off
chcp 65001 >nul
rem Публикация Christmas Wonderland на GitHub Pages: двойной клик по этому файлу.
rem 1) собирает сайт в папку docs, 2) сохраняет изменения в git, 3) отправляет на GitHub.
rem Через 1-2 минуты сайт обновится: https://albina333777v-lgtm.github.io/christmas-wonderland/
cd /d "%~dp0"
set "PATH=%LOCALAPPDATA%\Programs
ode-v22.23.5-win-x64;%PATH%"
call npm run build
if errorlevel 1 goto fail
git add -A
git diff --cached --quiet && (echo Нет изменений - публиковать нечего.& goto done)
git commit -m "Обновление сайта %date% %time:~0,5%"
git push origin main
if errorlevel 1 goto fail
echo.
echo Готово! Через 1-2 минуты откройте: https://albina333777v-lgtm.github.io/christmas-wonderland/
goto done
:fail
echo.
echo Что-то пошло не так - пришлите текст выше в чат.
:done
pause
