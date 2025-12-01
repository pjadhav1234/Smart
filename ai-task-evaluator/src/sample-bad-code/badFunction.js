// INTENTIONALLY BAD FUNCTION
// slow, weird, hard to read.

export function sumUpTo(n) {
  let s = 0;
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j < 1; j++) {
      s = s + i;
    }
  }
  return s;
}
