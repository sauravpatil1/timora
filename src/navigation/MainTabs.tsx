import React, { useCallback, useState } from 'react';
import { Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import { EntryDetail } from '../screens/timeline/EntryDetail.screen';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TimelineScreen } from '../screens/timeline/Timeline.screen';
import { MemoriesScreen } from '../screens/memories/Memories.screen';
import { PlacesScreen } from '../screens/places/Places.screen';
import { BucketListScreen } from '../screens/bucket-list/BucketList.screen';
import { CreateScreen } from '../screens/create/Create.screen';
import { Editor } from '../screens/editor/Editor.screen';
import type { FormKind } from '../screens/editor/hooks/useEditor';
import { Gallery } from '../screens/gallery/Gallery.screen';
import { usePalette } from '../components/ui';
import type { Entry } from '../database/repository';
import { WorkspaceContext, type GalleryFilter } from './workspace';
import { SettingsScreen } from '../screens/settings/Settings.screen';
import { useAppearance } from '../theme/ThemeProvider';
type Routes = {
  Timeline: undefined;
  Memories: undefined;
  Create: undefined;
  Places: undefined;
  'Bucket list': undefined;
};
const Tab = createBottomTabNavigator<Routes>();
function tabIcon(source: number) {
  return function TabIcon({ color, size }: { color: string; size: number }) {
    const { size: scale } = useAppearance();
    return (
      <Image
        source={source}
        resizeMode="contain"
        style={{
          width: Math.min(size, scale(22)),
          height: Math.min(size, scale(22)),
          tintColor: color,
        }}
      />
    );
  };
}
const icons = {
  Timeline: tabIcon(require('../assets/icons/timeline.png')),
  Memories: tabIcon(require('../assets/icons/memories.png')),
  Create: tabIcon(require('../assets/icons/create.png')),
  Places: tabIcon(require('../assets/icons/places.png')),
  'Bucket list': tabIcon(require('../assets/icons/bucketlist.png')),
};
type Overlay =
  | { type: 'settings' }
  | { type: 'detail'; saved?: boolean; entry: Entry }
  | { type: 'gallery'; filter: GalleryFilter }
  | { type: 'editor'; kind: FormKind; entry?: Entry };
export function MainTabs({ nativeMapEnabled }: { nativeMapEnabled: boolean }) {
  const { size } = useAppearance();
  const insets = useSafeAreaInsets();
  const p = usePalette(),
    navigation = useNavigationContainerRef<Routes>();
  const [overlay, setOverlay] = useState<Overlay>(),
    [revision, revise] = useState(0);
  const refresh = useCallback(() => revise(value => value + 1), []);
  function close() {
    setOverlay(undefined);
  }
  return (
    <WorkspaceContext.Provider
      value={{
        openSettings: () => setOverlay({ type: 'settings' }),
        revision,
        refresh,
        nativeMapEnabled,
        openEntry: entry => setOverlay({ type: 'detail', entry }),
        openGallery: filter => setOverlay({ type: 'gallery', filter }),
        openEditor: (kind, entry) =>
          setOverlay({ type: 'editor', kind, entry }),
      }}
    >
      <NavigationContainer ref={navigation}>
        <Tab.Navigator
          backBehavior="history"
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarAccessibilityLabel: route.name,
            sceneStyle: { backgroundColor: p.bg },
            tabBarLabelStyle: { fontSize: size(12) },
            tabBarStyle: {
              height: size(64) + insets.bottom,
              paddingTop: 5,
              backgroundColor: p.soft,
              borderTopColor: p.rule,
            },
            tabBarLabelPosition: 'below-icon',
            tabBarActiveTintColor: p.accent,
            tabBarInactiveTintColor: p.muted,
            tabBarIcon: icons[route.name],
          })}
        >
          <Tab.Screen name="Timeline" component={TimelineScreen} />
          <Tab.Screen name="Memories" component={MemoriesScreen} />
          <Tab.Screen name="Create" component={CreateScreen} />
          <Tab.Screen name="Places" component={PlacesScreen} />
          <Tab.Screen name="Bucket list" component={BucketListScreen} />
        </Tab.Navigator>
      </NavigationContainer>
      {overlay?.type === 'settings' && <SettingsScreen close={close} />}
      {overlay?.type === 'detail' && (
        <EntryDetail item={overlay.entry} saved={overlay.saved} close={close} />
      )}
      {overlay?.type === 'gallery' && (
        <Gallery {...overlay.filter} changed={refresh} close={close} />
      )}
      {overlay?.type === 'editor' && (
        <Editor
          kind={overlay.kind}
          entry={overlay.entry}
          close={close}
          saved={entry => {
            navigation.navigate(
              overlay.kind === 'Bucket list' || overlay.kind === 'Experience'
                ? 'Bucket list'
                : 'Timeline',
            );
            refresh();
            if (entry) setOverlay({ type: 'detail', entry, saved: true });
            else close();
          }}
        />
      )}
    </WorkspaceContext.Provider>
  );
}
