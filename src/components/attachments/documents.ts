import { Alert, NativeModules } from 'react-native';
import type { Attachment } from '../../database/repository';
type DocumentAccess = {
  pick: () => Promise<Attachment[]>;
  preview: (uri: string, bookmark: string | null) => Promise<void>;
};
const access = NativeModules.AttachmentDocuments as DocumentAccess;
export async function pickDocuments() {
  return access.pick();
}
export async function openDocument(file: Attachment) {
  try {
    await access.preview(file.uri, file.bookmark ?? null);
  } catch {
    Alert.alert(
      'Document unavailable',
      'Check that the original file is still accessible and that a compatible viewer is installed.',
    );
  }
}
