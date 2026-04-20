let num = [5, 8, 2, 9, 3]

num.push(1)
console.log(num.sort())
console.log(`O vetor tem ${num.length} posições`)
console.log(`O primeiro valor do vetor é ${num[0]}`)

for(let posi = 0; posi < num.length; posi++){
    console.log(num[posi])
}