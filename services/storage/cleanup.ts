import { loadReceipts, saveReceipts } from "./localStorage";
import { deleteImage } from "./fileStorage";

export const cleanupExpiredReceipts = async () => {
  const receipts = await loadReceipts();
  const now = Date.now();

  const valid = [];

  for (const receipt of receipts) {
    if (receipt.expiresAt < now) {
      await deleteImage(receipt.localUri);
    } else {
      valid.push(receipt);
    }
  }

  await saveReceipts(valid);
};
