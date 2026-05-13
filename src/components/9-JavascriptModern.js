// // Spread Operator => membuat salinan dari array atau object. (...)
// let nilai = [70,80,90]
// let nilaiBaru = [...nilai, 100]
// console.log(nilai) // data lama tetap utuh
// console.log(nilaiBaru)

// let a = [1,2,3]
// // shallow copy
// // let b = a
// // console.log(a) // data lama ikut berubah

// //deep copy
// let b = [...a]
// b.push(4)
// console.log(a) // data lama tetap utuh
// console.log(b) // data baru hanya di b

// //rest parameter => menggabungkan beberapa nilai menjadi satu array. (...)
// const totalNilai = (...nilai) => {
//   return nilai.reduce((a, b) => a + b, 0)
// }

// console.log(totalNilai(2,3,4,5)) // output: 14

// optional chaining => mengakses properti dari objek yang mungkin tidak ada tanpa menyebabkan error. (?.)
let user = {
  name: null,
  address: {
    country: 'USA',
    city: 'New York'
  }
}

console.log(user?.address?.city) // output: New York
// console.log(user?.contact?.email) // output: undefined (tidak error)

// nullish coalescing
console.log(user?.contact?.email ?? 'Email tidak tersedia') // output: Email tidak tersedia
console.log(user?.name ?? 'Guest') // output: John