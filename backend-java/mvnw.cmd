@REM ----------------------------------------------------------------------------
@REM Maven Wrapper startup batch script for Windows.
@REM ----------------------------------------------------------------------------
@echo off
setlocal

set "BASEDIR=%~dp0"
set "WRAPPER_PROPERTIES=%BASEDIR%.mvn\wrapper\maven-wrapper.properties"

if not exist "%WRAPPER_PROPERTIES%" (
  echo Maven Wrapper properties file not found: %WRAPPER_PROPERTIES%
  exit /b 1
)

set "MAVEN_USER_HOME=%MAVEN_USER_HOME%"
if "%MAVEN_USER_HOME%"=="" set "MAVEN_USER_HOME=%USERPROFILE%\.m2"

for /f "tokens=1,* delims==" %%A in ('findstr /b "distributionUrl=" "%WRAPPER_PROPERTIES%"') do set "DISTRIBUTION_URL=%%B"

if "%DISTRIBUTION_URL%"=="" (
  echo distributionUrl not found in %WRAPPER_PROPERTIES%
  exit /b 1
)

for %%A in ("%DISTRIBUTION_URL:/=\%") do set "DISTRIBUTION_FILE=%%~nxA"
set "DISTRIBUTION_NAME=%DISTRIBUTION_FILE:-bin.zip=%"
set "DISTRIBUTION_DIR=%MAVEN_USER_HOME%\wrapper\dists\%DISTRIBUTION_FILE:-bin.zip=-bin%"
set "MAVEN_HOME="

for /d /r "%DISTRIBUTION_DIR%" %%D in (%DISTRIBUTION_NAME%) do (
  if exist "%%D\bin\mvn.cmd" set "MAVEN_HOME=%%D"
)

if "%MAVEN_HOME%"=="" (
  set "DOWNLOAD_DIR=%DISTRIBUTION_DIR%\download"
  set "ZIP_PATH=%DOWNLOAD_DIR%\%DISTRIBUTION_FILE%"

  if not exist "%DOWNLOAD_DIR%" mkdir "%DOWNLOAD_DIR%"

  if not exist "%ZIP_PATH%" (
    echo Downloading Maven from %DISTRIBUTION_URL%
    powershell -NoProfile -ExecutionPolicy Bypass -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri '%DISTRIBUTION_URL%' -OutFile '%ZIP_PATH%'"
    if errorlevel 1 exit /b 1
  )

  echo Extracting Maven to %DOWNLOAD_DIR%
  powershell -NoProfile -ExecutionPolicy Bypass -Command "Expand-Archive -Force -Path '%ZIP_PATH%' -DestinationPath '%DOWNLOAD_DIR%'"
  if errorlevel 1 exit /b 1

  for /d /r "%DOWNLOAD_DIR%" %%D in (%DISTRIBUTION_NAME%) do (
    if exist "%%D\bin\mvn.cmd" set "MAVEN_HOME=%%D"
  )
)

if "%MAVEN_HOME%"=="" (
  echo Could not find Maven distribution %DISTRIBUTION_NAME%
  exit /b 1
)

"%MAVEN_HOME%\bin\mvn.cmd" %*
endlocal
