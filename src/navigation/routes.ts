import {
  useNavigation,
  type NavigatorScreenParams,
} from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { Dream, Entry, Photo } from '../database/repository';
import type { GalleryFilter } from './workspace';
import type { FormKind } from '../screens/editor/hooks/useEditor';
import type { AttachmentTarget } from '../screens/bucket-list/components/EditAttachments';
export type Tabs = {
  Timeline: undefined;
  Memories: undefined;
  Create: undefined;
  Places: undefined;
  'Bucket list': undefined;
};
export type Routes = {
  Home: NavigatorScreenParams<Tabs> | undefined;
  Settings: undefined;
  Entry: { entry: Entry; saved?: boolean };
  Editor: { kind: FormKind; entry?: Entry };
  Gallery: GalleryFilter;
  Photo: { photo: Photo };
  Month: { month: string; favorites: boolean; query: string };
  PlaceAlbums: undefined;
  Place: { id: string; title: string };
  Collection: { id: number; title: string };
  Experience: { dream: Dream };
  Checklist: { dream: Dream };
  Attachments: { target: AttachmentTarget };
};
export const useAppNavigation = () =>
  useNavigation<NativeStackNavigationProp<Routes>>();
