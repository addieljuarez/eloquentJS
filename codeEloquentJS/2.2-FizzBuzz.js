// // Solución 1
// for(let i=1; i<= 100; i++){
//   if(i % 3 == 0 ){
//     console.log('Fizz')
//     continue
//   }
//   if(i % 5 == 0) {
//     console.log('Buzz')
//     continue
//   }
//   console.log(i)
// }

// Solución 2

for (let i = 1; i <= 100; i++) {
  let output = ''
  if (i % 3 === 0) output += 'Fizz'
  if (i % 5 === 0) output += 'Buzz'

  console.log(output || i)
}
