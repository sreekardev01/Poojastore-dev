const CHAR_CODES = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export function generateOrderNumber(): string {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');

  let randomPart = 'POJ';
  for (let i = 0; i < 6; i++) {
    randomPart += CHAR_CODES.charAt(Math.floor(Math.random() * CHAR_CODES.length));
  }

  return `POJ${year}${month}${day}${randomPart.slice(3)}`;
}
