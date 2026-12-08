import {
  createNativeStackNavigator,
  type NativeStackHeaderProps,
  type NativeStackScreenProps,
} from '@react-navigation/native-stack';
import { StackActions } from '@react-navigation/native';
import { StoryAlbum } from '../components/StoryAlbum';
import { monthName } from '../utils/journal';
import { useEntries } from '../screens/timeline/hooks/useEntries';
import { ExperienceScreen } from '../screens/bucket-list/Experience.screen';
import { EditAttachments } from '../screens/bucket-list/components/EditAttachments';
import { Checklist } from '../screens/bucket-list/components/Checklist';
import { LibraryPhoto } from '../screens/gallery/Gallery.screen';
import { dreams } from '../database/repository';
import { trackScreen } from './telemetry';
import React, { useCallback, useState } from 'react';
import { Image } from 'react-native';
import {
  createBottomTabNavigator,
  type BottomTabHeaderProps,
} from '@react-navigation/bottom-tabs';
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
import { WorkspaceContext } from './workspace';
import { SettingsScreen } from '../screens/settings/Settings.screen';
import { useAppearance } from '../theme/ThemeProvider';
import { type Routes, type Tabs } from './routes';
import { AppHeader } from '../components/AppHeader';
import { useWorkspace } from './workspace';
const Tab = createBottomTabNavigator<Tabs>();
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
function StackHeader({ navigation, options, route }: NativeStackHeaderProps) {
  return (
    <AppHeader title={options.title ?? route.name} back={navigation.goBack} />
  );
}
function TabHeader({ route }: BottomTabHeaderProps) {
  const { openSettings } = useWorkspace();
  return (
    <AppHeader
      title={route.name === 'Timeline' ? 'My timeline' : route.name}
      settings={openSettings}
    />
  );
}
function TabsScreen() {
  const p = usePalette(),
    { size } = useAppearance(),
    insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      backBehavior="history"
      screenOptions={({ route }) => ({
        header: TabHeader,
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
      <Tab.Screen name="Places" children={() => <PlacesScreen />} />
      <Tab.Screen name="Bucket list" children={() => <BucketListScreen />} />
    </Tab.Navigator>
  );
}

const Stack = createNativeStackNavigator<Routes>();
function MonthAlbum({ route }: NativeStackScreenProps<Routes, 'Month'>) {
  const { month, favorites, query } = route.params;
  const { items } = useEntries(query);
  return (
    <StoryAlbum
      entries={items.filter(
        entry => entry.day.startsWith(month) && (!favorites || entry.favorite),
      )}
    />
  );
}
function Experience({ route }: NativeStackScreenProps<Routes, 'Experience'>) {
  const { revision } = useWorkspace(),
    [dream, setDream] = useState(route.params.dream);
  React.useEffect(() => {
    let active = true;
    dreams()
      .then(rows => {
        const match = rows.find(d => d.id === route.params.dream.id);
        if (active && match) setDream(match);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [revision, route.params.dream.id]);
  return <ExperienceScreen dream={dream} />;
}
export function MainTabs({ nativeMapEnabled }: { nativeMapEnabled: boolean }) {
  const nav = useNavigationContainerRef<Routes>(),
    p = usePalette();
  const [revision, revise] = useState(0),
    refresh = useCallback(() => revise(v => v + 1), []);
  const previous = React.useRef('');
  function track() {
    const name = nav.getCurrentRoute()?.name;
    if (name && previous.current !== name) {
      previous.current = name;
      trackScreen(name);
    }
  }
  function afterSave(kind: FormKind, entry?: Entry) {
    refresh();
    const screen =
      kind === 'Bucket list' || kind === 'Experience'
        ? 'Bucket list'
        : 'Timeline';
    nav.resetRoot({
      index: entry ? 1 : 0,
      routes: [
        { name: 'Home', params: { screen } },
        ...(entry
          ? [{ name: 'Entry' as const, params: { entry, saved: true } }]
          : []),
      ],
    });
  }
  return (
    <WorkspaceContext.Provider
      value={{
        nativeMapEnabled,
        revision,
        refresh,
        openSettings: () => nav.navigate('Settings'),
        openEditor: (kind, entry) =>
          nav.dispatch(StackActions.push('Editor', { kind, entry })),
        openEntry: entry => nav.dispatch(StackActions.push('Entry', { entry })),
        openGallery: filter =>
          nav.dispatch(StackActions.push('Gallery', filter)),
      }}
    >
      <NavigationContainer ref={nav} onReady={track} onStateChange={track}>
        <Stack.Navigator
          screenOptions={{
            contentStyle: { backgroundColor: p.bg },
            header: StackHeader,
          }}
        >
          <Stack.Screen
            name="Home"
            component={TabsScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen name="Settings">
            {({ navigation }) => <SettingsScreen close={navigation.goBack} />}
          </Stack.Screen>
          <Stack.Screen
            name="Editor"
            options={({ route }) => ({
              title:
                (route.params.entry ? 'Edit ' : 'New ') +
                route.params.kind.toLowerCase(),
            })}
          >
            {({ route, navigation }) => (
              <Editor
                {...route.params}
                close={navigation.goBack}
                saved={entry => afterSave(route.params.kind, entry)}
              />
            )}
          </Stack.Screen>
          <Stack.Screen
            name="Entry"
            options={({ route }) => ({ title: route.params.entry.title })}
          >
            {({ route, navigation }) => (
              <EntryDetail
                item={route.params.entry}
                saved={route.params.saved}
                close={navigation.goBack}
              />
            )}
          </Stack.Screen>
          <Stack.Screen
            name="Gallery"
            options={({ route }) => ({
              title:
                route.params.day ??
                (route.params.location ? 'Photos here' : 'My photos'),
            })}
          >
            {({ route }) => <Gallery {...route.params} changed={refresh} />}
          </Stack.Screen>
          <Stack.Screen
            name="Photo"
            options={({ route }) => ({
              title: route.params.photo.filename || 'Photo',
            })}
          >
            {({ route }) => <LibraryPhoto selected={route.params.photo} />}
          </Stack.Screen>
          <Stack.Screen
            name="Month"
            component={MonthAlbum}
            options={({ route }) => ({
              title:
                monthName(route.params.month + '-01').split(' ')[0] +
                ' on film',
            })}
          />
          <Stack.Screen name="PlaceAlbums" options={{ title: 'Place albums' }}>
            {() => <PlacesScreen browse />}
          </Stack.Screen>
          <Stack.Screen
            name="Place"
            options={({ route }) => ({ title: route.params.title })}
          >
            {({ route }) => <PlacesScreen selected={route.params.id} />}
          </Stack.Screen>
          <Stack.Screen
            name="Collection"
            options={({ route }) => ({ title: route.params.title })}
          >
            {({ route }) => <BucketListScreen listId={route.params.id} />}
          </Stack.Screen>
          <Stack.Screen
            name="Experience"
            component={Experience}
            options={({ route }) => ({ title: route.params.dream.title })}
          />
          <Stack.Screen name="Checklist">
            {({ route, navigation }) => (
              <Checklist dream={route.params.dream} close={navigation.goBack} />
            )}
          </Stack.Screen>
          <Stack.Screen
            name="Attachments"
            options={{ title: 'Edit attachments' }}
          >
            {({ route, navigation }) => (
              <EditAttachments
                target={route.params.target}
                close={navigation.goBack}
                saved={() => {
                  refresh();
                  navigation.goBack();
                }}
              />
            )}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </WorkspaceContext.Provider>
  );
}
