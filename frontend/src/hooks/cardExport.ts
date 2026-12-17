import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { toPng } from 'html-to-image';
import { downloadDataUrl } from '../utils/download';

export type ExportStatus = 'idle' | 'exporting' | 'done' | 'error';

export interface UseCardExportResult {
  frontRef: RefObject<HTMLDivElement | null>;
  backRef: RefObject<HTMLDivElement | null>;
  exportPng: () => Promise<void>; // gxpass-{userName}-front.png と -back.png
  printPdf: () => Promise<void>;
  status: ExportStatus;
  error: string | null;
}

// 名刺（344×208px）を 1075×650px（91×55mm を 300dpi）にする倍率
const PNG_PIXEL_RATIO = 1075 / 344;

// 2 つ目のダウンロードを少し遅らせる（続けて始めると、ブラウザに止められることがあるため）
const SECOND_DOWNLOAD_DELAY_MS = 400;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// 名刺の要素を PNG のデータ URL にする
const renderPng = async (node: HTMLElement): Promise<string> => {
  const options = { pixelRatio: PNG_PIXEL_RATIO };
  // iOS Safari では、1 回目は画像やフォントが抜けることがあるので、2 回作って 2 回目を使う
  await toPng(node, options);
  return toPng(node, options);
};

export const useCardExport = (userName: string): UseCardExportResult => {
  const frontRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<ExportStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const exportPng = useCallback(async () => {
    const front = frontRef.current;
    const back = backRef.current;
    if (!front || !back) return;

    setStatus('exporting');
    setError(null);
    try {
      // フォントの読み込みが終わる前に書き出すと、別のフォントで画像になってしまう
      await document.fonts.ready;
      const frontPng = await renderPng(front);
      const backPng = await renderPng(back);

      downloadDataUrl(frontPng, `gxpass-${userName}-front.png`);
      await wait(SECOND_DOWNLOAD_DELAY_MS);
      downloadDataUrl(backPng, `gxpass-${userName}-back.png`);
      setStatus('done');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
      setStatus('error');
    }
  }, [userName]);

  const printPdf = useCallback(async () => {
    setError(null);
    await document.fonts.ready;
    // CardExportSheet.css の印刷用スタイルは、body に bc-printing が付いているときだけ効く
    document.body.classList.add('bc-printing');
    window.print();
  }, []);

  // 印刷画面を閉じたら（印刷・PDF 保存・キャンセルのどれでも）元に戻す
  useEffect(() => {
    const handleAfterPrint = () => document.body.classList.remove('bc-printing');
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('afterprint', handleAfterPrint);
      document.body.classList.remove('bc-printing');
    };
  }, []);

  return { frontRef, backRef, exportPng, printPdf, status, error };
};
