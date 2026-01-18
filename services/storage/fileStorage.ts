import * as FileSystem from "expo-file-system/legacy";

const DIR = `${FileSystem.documentDirectory}receipts/`;

export const ensureDirExists = async () => {
  const dirInfo = await FileSystem.getInfoAsync(DIR);
  if (!dirInfo.exists) {
    await FileSystem.makeDirectoryAsync(DIR, { intermediates: true });
  }
};

export const saveImage = async (uri: string, id: string) => {
  await ensureDirExists();
  const dest = `${DIR}${id}.jpg`;
  await FileSystem.copyAsync({ from: uri, to: dest });
  return dest;
};

export const deleteImage = async (uri: string) => {
  await FileSystem.deleteAsync(uri, { idempotent: true });
};
