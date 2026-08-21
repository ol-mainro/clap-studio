import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceMp3Dir = path.resolve(__dirname, '../../source-assets/conjugarium/pack/mp3');
const distDir = path.resolve(__dirname, '../dist');
const distPackDir = path.resolve(distDir, 'pack');
const distAudioPackChansonsDir = path.resolve(distDir, 'audio/pack/chansons');

console.log('📦 Préparation du Pack MP3 pour la production...');

if (!fs.existsSync(sourceMp3Dir)) {
  console.error(`❌ Répertoire source introuvable : ${sourceMp3Dir}`);
  process.exit(1);
}

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}
if (!fs.existsSync(distPackDir)) {
  fs.mkdirSync(distPackDir, { recursive: true });
}
if (!fs.existsSync(distAudioPackChansonsDir)) {
  fs.mkdirSync(distAudioPackChansonsDir, { recursive: true });
}

// 1. Génération de l'archive ZIP complète
const zipOutputPath = path.resolve(distPackDir, 'conjugarium-pack-mp3.zip');
console.log(`⚡ Création du ZIP : ${zipOutputPath}`);

try {
  execSync(`zip -0 -r "${zipOutputPath}" . -x "*.DS_Store"`, {
    cwd: sourceMp3Dir,
    stdio: 'inherit',
  });
  console.log('✅ Archive ZIP créée avec succès !');
} catch (err) {
  console.error('❌ Erreur lors de la création du ZIP :', err);
}

// 2. Copie des chansons MP3 vers dist/audio/pack/chansons/
const sourceChansonsDir = path.resolve(sourceMp3Dir, 'chansons');
if (fs.existsSync(sourceChansonsDir)) {
  console.log(`📁 Copie des chansons vers ${distAudioPackChansonsDir}...`);
  try {
    execSync(`rsync -av --exclude='.DS_Store' "${sourceChansonsDir}/" "${distAudioPackChansonsDir}/"`, {
      stdio: 'inherit',
    });
    console.log('✅ Chansons copiées avec succès !');
  } catch (err) {
    console.error('❌ Erreur lors de la copie des chansons :', err);
  }
}

console.log('🎉 Préparation du Pack MP3 terminée avec succès !');
