module.exports = {
  preset: '@react-native/jest-preset',
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native[^/]*|@react-native(-community)?|@react-navigation|use-latest-callback|use-sync-external-store|color|color-string|color-name|query-string|decode-uri-component|split-on-first|filter-obj)/)',
  ],
  modulePathIgnorePatterns: ['<rootDir>/ios/build/', '<rootDir>/android/'],
};
