import { createContext, useContext } from 'react';
import type { Entry, PhotoLocation } from '../database/repository';
import type { FormKind } from '../screens/editor/hooks/useEditor';
export type GalleryFilter = { day?: string; location?: PhotoLocation };
type Workspace = {
  openSettings: () => void;
  revision: number;
  refresh: () => void;
  nativeMapEnabled: boolean;
  openEntry: (item: Entry) => void;
  openEditor: (kind: FormKind, entry?: Entry) => void;
  openGallery: (filter: GalleryFilter) => void;
};
export const WorkspaceContext = createContext<Workspace | null>(null);
export function useWorkspace() {
  const workspace = useContext(WorkspaceContext);
  if (!workspace) throw Error('A workspace provider is required');
  return workspace;
}
