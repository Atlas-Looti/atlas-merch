#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const featuresDir = path.join(__dirname, '..', 'src', 'features', 'shirtgen');

function updateImportsInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Update @/ imports to use the new structure
  content = content.replace(/@\/components\//g, '@/features/shirtgen/components/');
  content = content.replace(/@\/hooks\//g, '@/features/shirtgen/hooks/');
  content = content.replace(/@\/services\//g, '@/features/shirtgen/services/');
  content = content.replace(/@\/context\//g, '@/features/shirtgen/context/');
  content = content.replace(/@\/types\//g, '@/features/shirtgen/types/');
  content = content.replace(/@\/pages\//g, '@/features/shirtgen/pages/');
  content = content.replace(/@\/assets\//g, '@/features/shirtgen/assets/');
  content = content.replace(/@\/lib\//g, '@/features/shirtgen/lib/');
  
  // Update relative imports within shirtgen components
  content = content.replace(/from ["']\.\.\/ui\//g, 'from "@/features/shirtgen/components/ui/');
  content = content.replace(/from ["']\.\.\/layout\//g, 'from "@/features/shirtgen/components/layout/');
  
  // Update API calls to use new endpoint
  content = content.replace(/\/api\/printify/g, '/api/commerce/printify');
  
  // Remove react-router-dom imports and replace with Next.js navigation
  if (content.includes('react-router-dom')) {
    content = content.replace(/import \{[^}]*\} from ["']react-router-dom["'];?\n?/g, '');
    content = content.replace(/import \{[^}]*\} from 'react-router-dom';?\n?/g, '');
    
    // Add Next.js navigation imports if needed
    if (content.includes('useNavigate') || content.includes('Link')) {
      content = "import { useRouter } from 'next/navigation';\nimport Link from 'next/link';\n" + content;
      content = content.replace(/const navigate = useNavigate\(\);/g, 'const router = useRouter();');
      content = content.replace(/navigate\(/g, 'router.push(');
    }
  }
  
  fs.writeFileSync(filePath, content);
  console.log(`Updated imports in: ${filePath}`);
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      walkDir(filePath);
    } else if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.js') || file.endsWith('.jsx')) {
      updateImportsInFile(filePath);
    }
  });
}

console.log('Updating imports in shirtgen features...');
walkDir(featuresDir);
console.log('Import updates complete!');