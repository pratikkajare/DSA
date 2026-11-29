const n = 5;

for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= n - i; j++) {
    process.stdout.write('_');
  }
  for (let k = n - i; k < n; k++) {
    // for (let k = i; k <= i; k++)
    process.stdout.write('*');
  }
  console.log(' ');
}
