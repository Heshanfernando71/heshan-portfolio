@echo off
set PATH=%CD%\node\node-v20.11.1-win-x64;%PATH%
call npm run build > build_output.log 2>&1
echo Done.
