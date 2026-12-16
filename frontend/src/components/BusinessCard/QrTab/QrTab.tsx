import { useState } from 'react';
import './QrTab.css';
import { downloadDataUrl } from '../../../utils/download';
import type { QrState } from '../../../types/businessCard';

interface QrTabProps {
  userName: string;
  cardUrl: string;  // 名刺の持ち主のカードページの URL（QR に入っているものと同じ）。
                    // 「カードのURLをコピー」ではこれをコピーする。今開いているページの URL ではない。
  qr: QrState; // 読み込み中・取得済み・失敗のどれか
}

// 「QRのみ」タブ：対面で読み取ってもらうために、QR を大きく表示する
const QrTab = ({ userName, cardUrl, qr }: QrTabProps) => {
  const [message, setMessage] = useState('');

  const handleSaveQr = () => {
    if (qr.status !== 'ready') return;
    downloadDataUrl(qr.imageUrl, `gxpass-${userName}-qr.png`);
    setMessage('QR画像を保存しました');
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(cardUrl);
      setMessage('URLをコピーしました');
    } catch {
      // http の環境や、ブラウザが許可しない場合はコピーできない
      setMessage('コピーできませんでした。URLを長押しまたは選択してコピーしてください');
    }
  };

  return (
    <div className="qr-tab">
      <div className="qr-tab-body">
        <div className="qr-tab-code">
          {qr.status === 'ready' && (
            <img src={qr.imageUrl} alt="スキルカードのURLのQRコード" />
          )}
          {qr.status === 'loading' && <p className="qr-tab-state">QRコードを読み込み中…</p>}
          {qr.status === 'error' && (
            <p className="qr-tab-state qr-tab-state--error" role="alert">
              QRコードを取得できませんでした
              <span className="qr-tab-state-hint">下の「URLをコピー」で共有できます</span>
            </p>
          )}
        </div>
        <div className="qr-tab-details">
          <p className="qr-tab-id">ID：{userName}</p>
          <p className="qr-tab-url">{cardUrl}</p>
        </div>
      </div>

      <div className="qr-tab-actions">
        <p className="qr-tab-message" role="status">
          {message}
        </p>
        <div className="qr-tab-buttons">
          <button
            type="button"
            className="qr-tab-button qr-tab-button--primary"
            onClick={handleSaveQr}
            disabled={qr.status !== 'ready'}
          >
            QR画像を保存
          </button>
          <button type="button" className="qr-tab-button" onClick={handleCopyUrl}>
            URLをコピー
          </button>
        </div>
      </div>
    </div>
  );
};

export default QrTab;
