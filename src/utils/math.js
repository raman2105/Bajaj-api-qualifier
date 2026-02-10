const fibonacci = (n) => {
  const result = [];
  if (n === 0) return result;

  let a = 0, b = 1;

  for (let i = 0; i < n; i++) {
    result.push(a);
    [a, b] = [b, a + b];
  }

  return result;
};

const isPrime = (num) => {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;

  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
};

const getPrimes = (arr) => {
  return arr.filter(isPrime);
};

const gcd = (a, b) => {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
};

const hcf = (arr) => {
  return arr.reduce((acc, val) => gcd(acc, val));
};

const lcm = (arr) => {
  const lcmTwo = (a, b) => Math.abs(a * b) / gcd(a, b);
  return arr.reduce((acc, val) => lcmTwo(acc, val));
};

module.exports = {
  fibonacci,
  getPrimes,
  lcm,
  hcf
};
