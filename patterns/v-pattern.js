const n = 12;

for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= 2*n-1; j++) {
    if (i == j || i + j === 2*n) {
      process.stdout.write('x');
    } else {
      process.stdout.write(' ');
    }
  }

  console.log(' ');
}
//for only odd number
