// 言語名から、その言語に固有の色を決める（同じ名前なら必ず同じ色になる）
export const getLanguageColor = (name: string): string => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    // 文字コードを使って数字を生成
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  // 360度の中で色相を決める
  const hue = Math.abs(hash % 360);
  // 彩度70%、輝度55%に固定することで「黒くならない」「鮮やか」を両立
  return `hsl(${hue}, 70%, 55%)`;
};
