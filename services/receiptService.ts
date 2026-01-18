// import { Receipt } from "@/types/receipt";
// import { generateId } from "@/utils/generateId";
// import { saveImage } from "./storage/fileStorage";
// import { loadReceipts, saveReceipts } from "./storage/localStorage";

// export const receiptService = {
//   async getAll(): Promise<Receipt[]> {
//     return await loadReceipts();
//   },

//   async save(uri: string, expiryDays: number) {
//     const id = generateId();
//     const localUri = await saveImage(uri, id);

//     const receipt: Receipt = {
//       id,
//       localUri,
//       createdAt: Date.now(),
//       expiresAt: Date.now() + expiryDays * 24 * 60 * 60 * 1000,
//       synced: false,
//     };

//     const existing = await loadReceipts();
//     await saveReceipts([receipt, ...existing]);
//   },
  

//   async remove(id: string) {
//     const receipts = await loadReceipts();
//     const updated = receipts.filter((r) => r.id !== id);
//     await saveReceipts(updated);
//   },
// };


import * as FileSystem from "expo-file-system/legacy";
import { Receipt } from "@/types/receipt";
import { generateId } from "@/utils/generateId";
import { saveImage } from "./storage/fileStorage";
import { loadReceipts, saveReceipts } from "./storage/localStorage";

export const receiptService = {
  async getAll(): Promise<Receipt[]> {
    return await loadReceipts();
  },

  async save(
    uri: string,
    expiryDays: number,
    metadata?: {
      docType?: string;
      docName?: string;
      description?: string;
      startDate?: any;
      endDate?: any;
      fileType?: string;
    }
  ) {
    const id = generateId();
    const localUri = await saveImage(uri, id);

    const receipt: Receipt = {
      id,
      localUri,
      createdAt: Date.now(),
      expiresAt: Date.now() + expiryDays * 24 * 60 * 60 * 1000,
      synced: false,
      ...metadata,
    };

    const existing = await loadReceipts();
    await saveReceipts([receipt, ...existing]);
  },

  async remove(id: string) {
    const receipts = await loadReceipts();
    const receipt = receipts.find((r) => r.id === id);

    // 🔥 delete image file
    if (receipt?.localUri) {
      await FileSystem.deleteAsync(receipt.localUri, {
        idempotent: true,
      });
    }

    // 🔥 update storage
    const updated = receipts.filter((r) => r.id !== id);
    await saveReceipts(updated);
  },
};
