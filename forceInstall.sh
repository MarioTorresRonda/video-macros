# Remove Next.js local cache and local packages
rm -rf .next node_modules package-lock.json

# Clear the global npm cache
npm cache clean --force

# Perform a fresh, clean installation
npm install