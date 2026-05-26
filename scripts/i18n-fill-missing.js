const fs = require('fs');
const path = require('path');

// Collect all translation keys from source files
function collectKeys() {
  const keys = new Set();
  const extensions = ['.tsx', '.ts', '.jsx', '.js'];
  
  function scanDirectory(dir) {
    const files = fs.readdirSync(dir);
    
    for (const file of files) {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory() && !['node_modules', '.next', '.git'].includes(file)) {
        scanDirectory(fullPath);
      } else if (extensions.some(ext => file.endsWith(ext))) {
        const content = fs.readFileSync(fullPath, 'utf8');
        
        // Find t("key") and tr("key") patterns
        const matches = content.match(/\bt\s*\(\s*['"]([\w.]+)['"]\s*\)/g) || [];
        const trMatches = content.match(/\btr\s*\(\s*['"]([\w.]+)['"]/g) || [];
        
        [...matches, ...trMatches].forEach(match => {
          const keyMatch = match.match(/['"]([\w.]+)['"]/);
          if (keyMatch) {
            keys.add(keyMatch[1]);
          }
        });
      }
    }
  }
  
  scanDirectory(process.cwd());
  return Array.from(keys).sort();
}

// Set nested object property
function setNestedProperty(obj, path, value) {
  const parts = path.split('.');
  let current = obj;
  
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    if (!(part in current)) {
      current[part] = {};
    }
    current = current[part];
  }
  
  current[parts[parts.length - 1]] = value;
}

// Check if nested property exists
function hasNestedProperty(obj, path) {
  const parts = path.split('.');
  let current = obj;
  
  for (const part of parts) {
    if (!(part in current)) {
      return false;
    }
    current = current[part];
  }
  
  return true;
}

// Fill missing keys in locale files
function fillMissingKeys() {
  const keys = collectKeys();
  const locales = ['ru', 'en', 'hy'];
  const placeholders = {
    ru: key => `<РУС: ${key}>`,
    en: key => `<EN: ${key}>`,
    hy: key => `<HY: ${key}>`
  };
  
  const results = {};
  
  for (const locale of locales) {
    const filePath = path.join(process.cwd(), 'public', 'locales', locale, 'common.json');
    
    let data = {};
    if (fs.existsSync(filePath)) {
      data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
    
    const added = [];
    
    for (const key of keys) {
      if (!hasNestedProperty(data, key)) {
        setNestedProperty(data, key, placeholders[locale](key));
        added.push(key);
      }
    }
    
    // Write back with proper formatting
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
    
    results[locale] = added;
  }
  
  // Print results
  console.log('\n📊 Translation Keys Auto-Fill Results:');
  console.log('=====================================');
  
  for (const [locale, added] of Object.entries(results)) {
    console.log(`\n${locale.toUpperCase()}: ${added.length} keys added`);
    if (added.length > 0) {
      added.forEach(key => console.log(`  + ${key}`));
    }
  }
  
  console.log(`\n✅ Total unique keys found: ${keys.length}`);
  console.log('📁 Files updated: public/locales/{ru,en,hy}/common.json');
}

fillMissingKeys();

















