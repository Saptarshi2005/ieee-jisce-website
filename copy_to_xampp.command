#!/bin/bash
# 1-Click Script to Install/Update IEEE Website in XAMPP
cd "$(dirname "$0")"

HTDOCS="/Applications/XAMPP/xamppfiles/htdocs"

echo "========================================================"
echo "⚡ Installing IEEE JISCE Website to XAMPP htdocs..."
echo "========================================================"

if [ ! -d "$HTDOCS" ]; then
  echo "❌ Error: XAMPP htdocs directory not found at $HTDOCS"
  exit 1
fi

# Copy into /Applications/XAMPP/xamppfiles/htdocs/IEEE website /
mkdir -p "$HTDOCS/IEEE website "
cp -r IEEE_XAMPP_READY/* "$HTDOCS/IEEE website /"

# Also copy into /Applications/XAMPP/xamppfiles/htdocs/ieee/ for simple URL
mkdir -p "$HTDOCS/ieee"
cp -r IEEE_XAMPP_READY/* "$HTDOCS/ieee/"

echo "✅ SUCCESS! Website installed to XAMPP."
echo ""
echo "Open your browser to either:"
echo "👉 http://localhost/ieee/"
echo "👉 http://localhost/IEEE%20website%20/"
echo "========================================================"
