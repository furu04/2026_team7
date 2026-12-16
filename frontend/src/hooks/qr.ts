import { useEffect, useState } from 'react';
import type { QrResponse } from '../types/qr';

export const useQr = (user_name: string) => {
  const [qrData, setQrData] = useState<QrResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 画面を閉じた後や user_name が変わった後に届いた結果は使わない
    let cancelled = false;
    let objectUrl: string | null = null;

    const fetchQrData = async () => {
      try {
        const response = await fetch(`/api/v1/cards/${user_name}/qr`);
        if (!response.ok) {
          throw new Error(`Error fetching QR data: ${response.statusText}`);
        }
        const blob = await response.blob();
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        setQrData({ qr_image_url: objectUrl });
      } catch (err: unknown) {
        if (!cancelled) setError((err as Error).message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchQrData();

    return () => {
      cancelled = true;
      // 作った blob URL を解放して、メモリに画像が残り続けないようにする
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [user_name]);

  return { qrData, loading, error };
};
