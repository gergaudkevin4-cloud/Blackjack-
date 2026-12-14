#!/bin/bash
# Construit l'appli Android (AAB pour le Play Store + APK à installer) à partir du jeu.
# Prérequis : Node 24+, JDK 21, SDK Android (ANDROID_HOME), et la clé d'envoi :
#   FF_KEYSTORE=/chemin/fortune-foundry-upload.p12  FF_KEY_PASS=mot-de-passe
# Avant chaque nouvelle version : augmenter versionCode (et versionName) dans android/app/build.gradle.
set -e
cd "$(dirname "$0")"
npm install --silent
rm -rf www && mkdir www && cp ../index.html www/ && cp ../icon-*.png www/
npx cap sync android
cd android && ./gradlew --no-daemon --max-workers=1 bundleRelease assembleRelease
echo "AAB : android/app/build/outputs/bundle/release/app-release.aab"
echo "APK : android/app/build/outputs/apk/release/app-release.apk"
