export type Receipt = {
  id: string;
  localUri: string;
  createdAt: number;
  expiresAt: number;
  synced?: boolean;
  docType?: string;
  docName?: string;
  description?: string;
  startDate?: any;
  endDate?: any;
  fileType?: string;
};
