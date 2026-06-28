/* ======================================
   POLYBIUS CIPHER — Core Engine
   Mirrors the Java package logic
   ====================================== */

const square = [
  ['A', 'B', 'C', 'D', 'E'],
  ['F', 'G', 'H', 'I', 'K'],
  ['L', 'M', 'N', 'O', 'P'],
  ['Q', 'R', 'S', 'T', 'U'],
  ['V', 'W', 'X', 'Y', 'Z']
];

function findPosition(ch) {
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      if (square[i][j] === ch) return { row: i + 1, col: j + 1 };
    }
  }
  throw new Error('Character Not Found: ' + ch);
}

function getCharacter(row, col) {
  if (row < 1 || row > 5 || col < 1 || col > 5) throw new Error('Invalid Code');
  return square[row - 1][col - 1];
}

export function encrypt(text) {
  text = text.toUpperCase();
  const parts = [];
  for (const ch of text) {
    if (ch === ' ') {
      parts.push('/');
      continue;
    }
    if (!/[A-Z]/.test(ch)) continue;

    if (ch === 'J') {
      // J shares I's position (2,4)=24, add 2 → 26
      const p = findPosition('I');
      const code = (p.row * 10 + p.col) + 2;
      parts.push('' + code);
    } else {
      const p = findPosition(ch);
      parts.push('' + p.row + p.col);
    }
  }
  return parts.join(' ');
}

export function decrypt(text) {
  const parts = text.trim().split(/\s+/);
  let result = '';
  for (const s of parts) {
    if (s === '/') {
      result += ' ';
      continue;
    }
    if (s.length !== 2) throw new Error('Invalid Cipher Code: "' + s + '"');
    const num = parseInt(s, 10);
    if (isNaN(num)) throw new Error('Invalid Cipher Code: "' + s + '"');

    // 26 is the special J code (24 + 2)
    if (num === 26) {
      result += 'J';
    } else {
      const row = parseInt(s[0], 10);
      const col = parseInt(s[1], 10);
      result += getCharacter(row, col);
    }
  }
  return result;
}

export const SQUARE = square;
