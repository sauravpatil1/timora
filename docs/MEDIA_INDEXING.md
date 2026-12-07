# Device photos

Use Photos from Timeline or Memories, or Browse photo library from Places. Scan requests PhotoKit access on iOS and version-appropriate image access on Android. Both support selected photos. Android requests original media location alongside image access. A denied location permission still allows photo indexing. The app never requests live device location.

Scans enumerate accessible still images in batches of 48. A transaction upserts identifiers, library URIs, timestamps, names and nullable coordinates, groups dated photos into timeline memories, and saves the next cursor. Pause, close or interrupt a scan and scan again to resume. A completed scan restarts from the beginning on the next request. Missing or revoked assets can remain in the index. A failed full-size preview reports that the asset is unavailable. Scans currently run on demand. Video playback and library change subscriptions remain open.

Days use UTC because the library timestamps do not expose historical timezone offsets. User edits survive scans. Deleting an automatically created day entry suppresses recreation. The gallery loads 48 thumbnails per page. Places groups by coordinates rounded to three decimals and displays the 500 largest groups. Tap View photos here to browse a group.

## Maps

Android uses the native Google Maps SDK. Supply a restricted Maps SDK for Android key through the TIMORY_MAPS_KEY environment variable or the same Gradle property, then rebuild. Restrict the key to the application ID and signing certificate. Android builds without a key use an interactive OpenStreetMap tile map. iOS uses MapKit for the embedded map and the same Google Maps link for opening a place. The link shares the selected rounded coordinates when tapped. Viewing a map requests tiles for the visible area. Memories, milestones, journal entries and experiences can store an optional pin chosen on the map or entered as coordinates. Completing a pinned experience copies its coordinates to the achievement.

## Native compatibility

The dependency patches supply Swift Package Manager manifests, React Native header paths and New Architecture flags for CameraRoll and Maps. Android reads original EXIF through MediaStore content URIs when permission allows. Install dependencies with lifecycle scripts enabled so patch-package can apply these changes.
