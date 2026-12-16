import type { RefObject } from 'react';

export type ExportStatus = 'idle' | 'exporting' | 'done' | 'error';

export interface UseCardExportResult {
  frontRef: RefObject<HTMLDivElement | null>;
  backRef: RefObject<HTMLDivElement | null>;
  exportPng: () => Promise<void>; // gxpass-{userName}-front.png と -back.png
  printPdf: () => void;
  status: ExportStatus;
  error: string | null;
}