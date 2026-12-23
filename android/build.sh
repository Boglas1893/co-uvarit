#!/usr/bin/env bash
set -euo pipefail
out="$RUNNER_TEMP/kitchen"
mkdir -p "$out"/{res/drawable-nodpi,assets,classes}
tools="$ANDROID_HOME/build-tools/35.0.0"
platform="$ANDROID_HOME/platforms/android-35/android.jar"
cp icon512.png "$out/res/drawable-nodpi/tomato.png"
cp index.html style.css app.js core.js food.js recipes.js dinners.js timer.js art.js hero.svg manifest.webmanifest icon192.png icon512.png apple.png mobil.png "$out/assets/"
"$tools/aapt2" compile --dir "$out/res" -o "$out/resources.zip"
"$tools/aapt2" link -I "$platform" --manifest android/AndroidManifest.xml -A "$out/assets" -o "$out/package.apk" "$out/resources.zip"
javac --release 8 -encoding UTF-8 -cp "$platform" -d "$out/classes" android/MainActivity.java
cd "$out"
"$tools/d8" --min-api 26 --lib "$platform" --output . classes/cz/boglas/couvarit/*.class
zip -q -0 package.apk classes.dex
"$tools/zipalign" -f 4 package.apk unsigned.apk
"$tools/aapt" dump badging unsigned.apk | grep -E '^package:|^uses-permission:|^launchable-activity:'
