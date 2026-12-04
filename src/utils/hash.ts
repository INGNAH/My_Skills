export function hashString(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/** 按 slug 确定性计算 -1.00deg ~ +1.00deg 微倾角（§5.5 / §5.8） */
export function getCardRotation(slug: string): string {
  const deg = ((hashString(slug) % 201) / 100 - 1).toFixed(2);
  return `${deg}deg`;
}

export function shortHash(str: string): string {
  return hashString(str).toString(36).slice(0, 6);
}
