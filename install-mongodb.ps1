# MongoDB Installation Script for Windows
Write-Host "MongoDB Installation Script" -ForegroundColor Green
Write-Host "This script will download and install MongoDB Community Server" -ForegroundColor Yellow

# Create temp directory
$tempDir = "C:\temp\mongodb"
if (!(Test-Path $tempDir)) {
    New-Item -ItemType Directory -Path $tempDir -Force
}

# Download MongoDB
Write-Host "Downloading MongoDB Community Server..." -ForegroundColor Cyan
$url = "https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-7.0.5-signed.msi"
$installerPath = "$tempDir\mongodb-installer.msi"

try {
    Invoke-WebRequest -Uri $url -OutFile $installerPath
    Write-Host "Download completed successfully!" -ForegroundColor Green
} catch {
    Write-Host "Failed to download MongoDB. Please install manually from https://www.mongodb.com/try/download/community" -ForegroundColor Red
    exit 1
}

# Install MongoDB
Write-Host "Installing MongoDB..." -ForegroundColor Cyan
try {
    Start-Process -FilePath $installerPath -ArgumentList "/quiet", "/norestart" -Wait
    Write-Host "MongoDB installation completed!" -ForegroundColor Green
} catch {
    Write-Host "Installation failed. Please run the installer manually." -ForegroundColor Red
    exit 1
}

# Add MongoDB to PATH
$mongoPath = "C:\Program Files\MongoDB\Server\7.0\bin"
if (Test-Path $mongoPath) {
    $currentPath = [Environment]::GetEnvironmentVariable("PATH", "Machine")
    if ($currentPath -notlike "*$mongoPath*") {
        [Environment]::SetEnvironmentVariable("PATH", $currentPath + ";$mongoPath", "Machine")
        Write-Host "MongoDB added to PATH" -ForegroundColor Green
    }
}

# Start MongoDB service
Write-Host "Starting MongoDB service..." -ForegroundColor Cyan
try {
    Start-Service -Name "MongoDB" -ErrorAction SilentlyContinue
    Write-Host "MongoDB service started!" -ForegroundColor Green
} catch {
    Write-Host "Starting MongoDB manually..." -ForegroundColor Yellow
    Start-Process -FilePath "$mongoPath\mongod.exe" -WindowStyle Hidden
}

# Cleanup
Remove-Item -Path $tempDir -Recurse -Force

Write-Host "MongoDB installation and setup completed!" -ForegroundColor Green
Write-Host "You can now run the backend server." -ForegroundColor Cyan
