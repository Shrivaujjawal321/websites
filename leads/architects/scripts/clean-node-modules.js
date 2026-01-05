#!/usr/bin/env node
/**
 * Script to clean all node_modules folders from business directories
 * This helps transition to npm workspaces where dependencies are hoisted
 */

const fs = require('fs');
const path = require('path');

const businessesDir = path.join(__dirname, '..', 'businesses');

function deleteFolderRecursive(folderPath) {
  if (fs.existsSync(folderPath)) {
    fs.readdirSync(folderPath).forEach((file) => {
      const curPath = path.join(folderPath, file);
      if (fs.lstatSync(curPath).isDirectory()) {
        deleteFolderRecursive(curPath);
      } else {
        fs.unlinkSync(curPath);
      }
    });
    fs.rmdirSync(folderPath);
    return true;
  }
  return false;
}

function cleanNodeModules() {
  console.log('Scanning for node_modules folders in business directories...\n');

  let deleted = 0;
  let totalSize = 0;

  const businesses = fs.readdirSync(businessesDir).filter(f => {
    const fullPath = path.join(businessesDir, f);
    return fs.statSync(fullPath).isDirectory();
  });

  const websiteFolders = ['website', 'nextjs-app', 'nextjs-website', 'website-nextjs', 'nextjs-site'];

  businesses.forEach(business => {
    websiteFolders.forEach(folder => {
      const nodeModulesPath = path.join(businessesDir, business, folder, 'node_modules');

      if (fs.existsSync(nodeModulesPath)) {
        console.log(`Deleting: ${business}/${folder}/node_modules`);

        try {
          deleteFolderRecursive(nodeModulesPath);
          deleted++;
        } catch (err) {
          console.error(`  Error deleting: ${err.message}`);
        }
      }
    });
  });

  console.log(`\n✓ Deleted ${deleted} node_modules folders`);
  console.log('\nNow run "npm install" from the root directory to install dependencies with workspaces.');
}

cleanNodeModules();
