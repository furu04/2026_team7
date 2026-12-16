// GitHub の登録日から、エンジニア歴（満年数）を求める
export const getEngineerHistory = (
  registeredDate: string,
  now: Date = new Date(),
): number => {
  const start = new Date(registeredDate);
  let years = now.getFullYear() - start.getFullYear();
  // 今年の登録記念日をまだ迎えていなければ 1 年引く
  const thisYearMonthDay = new Date(
    now.getFullYear(),
    start.getMonth(),
    start.getDate(),
  );
  if (now < thisYearMonthDay) years--;
  return years > 0 ? years : 0;
};
