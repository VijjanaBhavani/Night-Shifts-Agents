const magicNumber = 42;
function calculate(a, b) {
  const unused = 'temp';
  if (a > 0) {
    return a + b + magicNumber;
  }
  return b;
}
