# Timory

Dream it. Live it. Remember it.

A local-first React Native application for keeping a timeline and turning bucket-list experiences into memories. This increment supports manual entries, shared bucket-list experiences, checklists and completion tracking. Scan device photos from Timeline or Memories to create daily photo memories. Places opens geotagged photos on a map. See [media indexing and map configuration](docs/MEDIA_INDEXING.md).

## Run in the configured workspace

Start Metro with yarn start, then use yarn android or yarn ios in another terminal. The native registration name is Timora and the launcher display name is Timory. iOS uses the repository’s Swift Package Manager integration. Set DEVELOPER_DIR to the selected Xcode developer directory if xcode-select points to Command Line Tools.

For a fresh dependency installation use npm ci --legacy-peer-deps with the committed package-lock.json. See docs/IMPLEMENTATION_STATUS.md for platform validation and outstanding product scope.

## Firebase Analytics and Crashlytics

Enable Analytics in the Firebase project and register Android app `com.timora` and iOS app `org.reactjs.native.example.Timora`. Place their configuration files at `android/app/google-services.json` and `ios/Timora/GoogleService-Info.plist`, then rebuild the app. Builds without these files run with telemetry inactive.

Screen views use fixed navigation route names. To verify Android reporting, run `adb shell setprop debug.firebase.analytics.app com.timora`, relaunch the app, switch tabs, and check Analytics DebugView. Clear the override with `adb shell setprop debug.firebase.analytics.app .none.`. To verify Crashlytics, trigger a test crash in a configured test build with the debugger detached, then reopen the app and check the Crashlytics dashboard.
