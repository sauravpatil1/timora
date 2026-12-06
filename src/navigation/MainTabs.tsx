import React, { useCallback, useState } from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import { TimelineScreen } from '../screens/timeline/Timeline.screen';
import { MemoriesScreen } from '../screens/memories/Memories.screen';
import { PlacesScreen } from '../screens/places/Places.screen';
import { BucketListScreen } from '../screens/bucket-list/BucketList.screen';
import { CreateSheet } from '../screens/create/components/CreateSheet';
import { Editor } from '../screens/editor/Editor.screen';
import type { FormKind } from '../screens/editor/hooks/useEditor';
import { Gallery } from '../screens/gallery/Gallery.screen';
import { usePalette } from '../components/ui';
import type { Entry } from '../database/repository';
import { WorkspaceContext, type GalleryFilter } from './workspace';
type Routes = {
  Timeline: undefined;
  Memories: undefined;
  Create: undefined;
  Places: undefined;
  'Bucket list': undefined;
};
const Tab = createBottomTabNavigator<Routes>();
function tabIcon(glyph: string) {
  return function TabIcon({ color, size }: { color: string; size: number }) {
    return (
      <Text accessible={false} style={{ color, fontSize: size }}>
        {glyph}
      </Text>
    );
  };
}
const icons = {
  Timeline: tabIcon('◷'),
  Memories: tabIcon('♡'),
  Create: tabIcon('＋'),
  Places: tabIcon('◎'),
  'Bucket list': tabIcon('☆'),
};
type Overlay =
  | { type: 'create' }
  | { type: 'gallery'; filter: GalleryFilter }
  | { type: 'editor'; kind: FormKind; entry?: Entry };
function CreateAction() {
  return null;
}
export function MainTabs({ nativeMapEnabled }: { nativeMapEnabled: boolean }) {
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
        revision,
        refresh,
        nativeMapEnabled,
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
            tabBarStyle: { backgroundColor: p.surface },
            tabBarActiveTintColor: p.accent,
            tabBarInactiveTintColor: p.muted,
            tabBarIcon: icons[route.name],
          })}
        >
          <Tab.Screen name="Timeline" component={TimelineScreen} />
          <Tab.Screen name="Memories" component={MemoriesScreen} />
          <Tab.Screen
            name="Create"
            component={CreateAction}
            listeners={{
              tabPress: event => {
                event.preventDefault();
                setOverlay({ type: 'create' });
              },
            }}
          />
          <Tab.Screen name="Places" component={PlacesScreen} />
          <Tab.Screen name="Bucket list" component={BucketListScreen} />
        </Tab.Navigator>
      </NavigationContainer>
      {overlay?.type === 'create' && <CreateSheet close={close} />}
      {overlay?.type === 'gallery' && (
        <Gallery {...overlay.filter} changed={refresh} close={close} />
      )}
      {overlay?.type === 'editor' && (
        <Editor
          kind={overlay.kind}
          entry={overlay.entry}
          close={close}
          saved={() => {
            navigation.navigate(
              overlay.kind === 'Bucket list' || overlay.kind === 'Experience'
                ? 'Bucket list'
                : 'Timeline',
            );
            refresh();
            close();
          }}
        />
      )}
    </WorkspaceContext.Provider>
  );
}
