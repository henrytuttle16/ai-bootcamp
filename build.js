#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Read environment variables
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

// Validate that environment variables are set
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.error('Error: SUPABASE_URL and SUPABASE_ANON_KEY environment variables must be set');
    process.exit(1);
}

// Read the source HTML file
const sourceHtml = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

// Replace placeholders with actual environment variables
const processedHtml = sourceHtml
    .replace('__SUPABASE_URL__', SUPABASE_URL)
    .replace('__SUPABASE_ANON_KEY__', SUPABASE_ANON_KEY);

// Create public directory if it doesn't exist
const publicDir = path.join(__dirname, 'public');
if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
}

// Write the processed HTML to public directory
fs.writeFileSync(path.join(publicDir, 'index.html'), processedHtml);

console.log('✓ Build complete! Environment variables injected into public/index.html');
