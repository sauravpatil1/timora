# Timory

Dream it. Live it. Remember it.

A local-first React Native application for keeping a timeline and turning bucket-list experiences into memories. This increment supports manual entries, shared bucket-list experiences, checklists and completion tracking. Scan device photos from Timeline or Memories to create daily photo memories. Places opens geotagged photos on a map. See [media indexing and map configuration](docs/MEDIA_INDEXING.md).

## Run in the configured workspace

Start Metro with yarn start, then use yarn android or yarn ios in another terminal. The native registration name is Timora and the launcher display name is Timory. iOS uses the repository’s Swift Package Manager integration. Set DEVELOPER_DIR to the selected Xcode developer directory if xcode-select points to Command Line Tools.

For a fresh dependency installation use npm ci --legacy-peer-deps with the committed package-lock.json. See docs/IMPLEMENTATION_STATUS.md for platform validation and outstanding product scope.
