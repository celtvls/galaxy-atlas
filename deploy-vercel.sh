#!/usr/bin/env bash
set -e

echo "Installing dependencies..."
npm install

echo "Running production build..."
npm run build

echo "Deploying to Vercel..."
npx vercel@latest --prod

echo "Done. Copy the production URL from the Vercel output."
