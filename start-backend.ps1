# Backend Startup Script for BBC Construction
cd "C:\Users\HP\OneDrive\Documents\Desktop\building website\backend"

# Set environment variables (replace YOUR_PASSWORD with your actual MongoDB Atlas password)
$env:PORT="5000"
$env:MONGODB_URI="mongodb://localhost:27017/construction_db"
$env:JWT_SECRET="construction_secret_key_2024"
$env:OWNER_PASSKEY="cva1992"
$env:UPLOAD_PATH="./uploads"

Write-Host "Starting Backend Server..." -ForegroundColor Green
Write-Host "Connecting to MongoDB at: $env:MONGODB_URI" -ForegroundColor Cyan

npm run dev


