import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useStyles } from './src/components/ui';
import { MainTabs } from './src/navigation/MainTabs';
import { useBootstrap } from './src/screens/welcome/hooks/useBootstrap';
import { WelcomeScreen } from './src/screens/welcome/Welcome.screen';
import { ThemeProvider, useAppearance } from './src/theme/ThemeProvider';
function AppContent({
  bootstrap,
  nativeMapEnabled = false,
}: {
  bootstrap: ReturnType<typeof useBootstrap>;
  nativeMapEnabled?: boolean;
}) {
  const { palette, name } = useAppearance(),
    styles = useStyles();
  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.fill, { backgroundColor: palette.bg }]}
    >
      <StatusBar
        barStyle={name === 'Midnight Plum' ? 'light-content' : 'dark-content'}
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
  const bootstrap = useBootstrap();
  return (
    <SafeAreaProvider>
      <ThemeProvider
        key={bootstrap.initialTheme}
        initial={bootstrap.initialTheme}
      >
        <AppContent {...props} bootstrap={bootstrap} />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
