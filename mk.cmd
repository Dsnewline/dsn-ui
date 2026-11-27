@echo off
setlocal
set GIT_AUTHOR_NAME=Alexander Fitcher's
set GIT_AUTHOR_EMAIL=82234313+deaglemeister@users.noreply.github.com
set GIT_COMMITTER_NAME=Alexander Fitcher's
set GIT_COMMITTER_EMAIL=82234313+deaglemeister@users.noreply.github.com
set "GITEXE=C:\Program Files\Git\cmd\git.exe"
"%GITEXE%" checkout --orphan clean-main
"%GITEXE%" reset
"%GITEXE%" add -A
for /f %%i in ('"%GITEXE%" write-tree') do set TREE=%%i
echo TREE=%TREE%
echo DSN UI Community packages.> msg.txt
echo.>> msg.txt
echo React components, tokens, themes, icons, flags, hooks, utils, registry, CLI, and MCP.>> msg.txt
"%GITEXE%" commit-tree %TREE% < msg.txt > hash.txt
set /p HASH=<hash.txt
echo HASH=%HASH%
"%GITEXE%" update-ref refs/heads/main %HASH%
"%GITEXE%" symbolic-ref HEAD refs/heads/main
"%GITEXE%" branch -D clean-main 2>nul
"%GITEXE%" log -1 --format=fuller
