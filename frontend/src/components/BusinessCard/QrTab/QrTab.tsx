import { useState } from 'react';
import './QrTab.css';
import { downloadDataUrl } from '../../../utils/download';

interface QrTabProps {
  userName: string;
  cardUrl: string;  // 名刺の持ち主のカードページの URL（QR に入っているものと同じ）。
                    // 「カードのURLをコピー」ではこれをコピーする。今開いているページの URL ではない。
  qrImageUrl: string | null; // 読み込み中は null
}

// 「QRのみ」タブ：対面で読み取ってもらうために、QR を大きく表示する
const QrTab = ({ userName, cardUrl, qrImageUrl }: QrTabProps) => {
  const [message, setMessage] = useState('');

  const handleSaveQr = () => {
    if (!qrImageUrl) return;
    downloadDataUrl(qrImageUrl, `gxpass-${userName}-qr.png`);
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
          {qrImageUrl ? (
            <img src={qrImageUrl} alt="スキルカードのURLのQRコード" />
          ) : (
            <p className="qr-tab-loading">QRコードを読み込み中…</p>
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
            disabled={!qrImageUrl}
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
