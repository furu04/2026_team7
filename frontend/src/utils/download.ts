// データ URL（または blob URL）を、指定したファイル名でダウンロードさせる
export const downloadDataUrl = (dataUrl: string, fileName: string): void => {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = fileName;
  // Firefox はページに追加されていないリンクのクリックを無視するので、一度追加する
  document.body.appendChild(link);
  link.click();
  link.remove();
};
