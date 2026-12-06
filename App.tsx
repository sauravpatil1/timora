import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { usePalette, styles } from './src/components/ui';
import { MainTabs } from './src/navigation/MainTabs';
import { useBootstrap } from './src/screens/welcome/hooks/useBootstrap';
import { WelcomeScreen } from './src/screens/welcome/Welcome.screen';
function AppContent({
  nativeMapEnabled = false,
}: {
  nativeMapEnabled?: boolean;
}) {
  const bootstrap = useBootstrap(),
    palette = usePalette();
  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.fill, { backgroundColor: palette.bg }]}
    >
      <StatusBar
        barStyle={palette.bg === '#14131A' ? 'light-content' : 'dark-content'}
      />
      {bootstrap.stage === 'Ready' ? (
        <MainTabs nativeMapEnabled={nativeMapEnabled} />
      ) : (
        <WelcomeScreen {...bootstrap} />
      )}
    </SafeAreaView>
  );
}
export default function App(props: { nativeMapEnabled?: boolean } = {}) {
  return (
    <SafeAreaProvider>
      <AppContent {...props} />
    </SafeAreaProvider>
  );
}
