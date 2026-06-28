$ErrorActionPreference = "Stop"

Write-Host "Installing dependencies..."
npm install

Write-Host "Running production build..."
npm run build

Write-Host "Deploying to Vercel..."
npx vercel@latest --prod

Write-Host "Done. Copy the production URL from the Vercel output."
