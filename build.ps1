# MaidSafe App Build Script
# Usage: .\build.ps1 -Platform android

param (
    [Parameter(Mandatory=$true)]
    [ValidateSet("android", "ios")]
    $Platform
)

Write-Host "🏗 Starting MaidSafe App build for $Platform..." -ForegroundColor Cyan

# 1. Install dependencies
Write-Host "📦 Installing dependencies..."
npm install

# 2. Run EAS build (local or cloud)
Write-Host "🚀 Running EAS build..."
npx eas build --platform $Platform --local

Write-Host "✅ Build complete!" -ForegroundColor Green
