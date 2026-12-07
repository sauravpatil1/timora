const fs = require('node:fs');
const path = require('node:path');

// Gradle reads sdk.dir, while the React Native CLI looks for ANDROID_HOME or adb on PATH.
if (!process.env.ANDROID_HOME) {
  const properties = path.join(__dirname, '../android/local.properties');
  const sdkDir = fs.existsSync(properties)
    ? fs
        .readFileSync(properties, 'utf8')
        .match(/^\s*sdk\.dir\s*=\s*(.+)$/m)?.[1]
    : undefined;
  const sdk =
    process.env.ANDROID_SDK_ROOT ||
    sdkDir?.trim().replace(/\\([\\: =])/g, '$1');
  if (sdk) process.env.ANDROID_HOME = sdk;
}
if (process.env.ANDROID_HOME) {
  process.env.PATH = [
    path.join(process.env.ANDROID_HOME, 'platform-tools'),
    path.join(process.env.ANDROID_HOME, 'emulator'),
    process.env.PATH,
  ].join(path.delimiter);
}
require('@react-native-community/cli').run('react-native');
