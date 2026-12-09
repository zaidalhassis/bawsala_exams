export const CREATOR_NAME = 'Zaid Alhassis';
export const CREATOR_PHONE = '0795703485';
export const BAWSALA_URL = 'https://bawsala-it.com/';
export const BAWSALA_LOGO_URL =
  'https://cdn.discordapp.com/attachments/1572670482141020161/1580188066893529148/BAWSALALOGO.png?ex=6b1a9051&is=6b193ed1&hm=c09d9ad4bf5352aaebf5b23a80617b8e223946addf4203069a13acfe7ccd5a86&';

export function formatArabicTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
