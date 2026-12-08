#!/bin/sh
set -eu
source_plist="$SRCROOT/Timora/GoogleService-Info.plist"
bundled_plist="$TARGET_BUILD_DIR/$UNLOCALIZED_RESOURCES_FOLDER_PATH/GoogleService-Info.plist"
if [ ! -f "$source_plist" ]; then
  rm -f "$bundled_plist"
  exit 0
fi
cp "$source_plist" "$bundled_plist"
"${BUILD_DIR%/Build/*}/SourcePackages/checkouts/firebase-ios-sdk/Crashlytics/run"
