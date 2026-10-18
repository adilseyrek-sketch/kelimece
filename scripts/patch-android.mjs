// Kleine Anpassungen am erzeugten Android-Projekt (läuft nach "cap add android").
import fs from 'node:fs';

const manifestPath = 'android/app/src/main/AndroidManifest.xml';
let xml = fs.readFileSync(manifestPath, 'utf8');

// 1) Nur Hochformat (das Spiel ist fürs Handy im Hochformat gebaut)
if (!xml.includes('android:screenOrientation')) {
  xml = xml.replace(/(<activity\b)/, '$1\n            android:screenOrientation="portrait"');
}
fs.writeFileSync(manifestPath, xml);

// 2) Gradle: Version aus package.json übernehmen (versionName) und versionCode setzen
const gradlePath = 'android/app/build.gradle';
let g = fs.readFileSync(gradlePath, 'utf8');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const code = process.env.GITHUB_RUN_NUMBER || '1';
g = g.replace(/versionCode\s+\d+/, `versionCode ${code}`).replace(/versionName\s+"[^"]*"/, `versionName "${pkg.version}"`);
// 3) Fester Signaturschlüssel: Updates lassen sich über eine bereits installierte Version installieren
if (!g.includes('kelimece-debug.keystore')) {
  g = g.replace(/(\n\s*buildTypes\s*\{)/, `
    signingConfigs {
        debug {
            storeFile rootProject.file('../kelimece-debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
    }$1`);
}
fs.writeFileSync(gradlePath, g);
console.log('Android-Projekt angepasst: Hochformat, Version', pkg.version, '(Build', code + ')');
