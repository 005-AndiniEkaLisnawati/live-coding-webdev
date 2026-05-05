// 1. ketahui sisi masing masing kubus
// 2. tentukan volume masing masing kubus
// 3. jumlahkaan kedua volume kubus
// 4. simpan hasil
import React from 'react'

//struktur function terdiri dari identitas function(nama), tanda kurung sebagai tempat menaruh parameter (), dan kurung kurawal sebagai batasan logika(scope).
export const MenentukanJumlahKeduaVol = () => {
  let kubusA = 8;
  let kubusB = 3;
  
  function hasil (a, b) {
    let volumeKubusA = a * a * a;
    let volumeKubusB = b * b * b;
    let total = volumeKubusA + volumeKubusB;
    return total;
  }
  // hasil(kubusA, kubusB)
  return (
    <div>
      <h1>Menetukan 2 jumlah vol kubus:</h1>
      <p>total kedua volume kubus a dengan sisi {kubusA} dan kubus b {kubusB} adalah {hasil(kubusA, kubusB)}</p>
    </div>
  )
}

// 1. Function Declaration
// Jenis function ini mengalami "Hoisting", artinya fungsinya ditarik ke atas oleh JavaScript.
// Kelebihannya: dapat dipanggil sebelum baris kode deklarasinya ditulis.
salam(); 

function salam() {
  console.log("halo dunia!");
}


// 2. Function Expression
// Function ini disimpan di dalam variabel. Tidak mengalami hoisting.
// Aturannya: function hanya bisa dipanggil SETELAH variabel tersebut dideklarasikan.
const salamsalaman = function () {
  console.log("mohon maaf lahir dan batin.");
};

salamsalaman(); // Harus dipanggil di bawah deklarasi


// // 3. Arrow Function
// // Fitur modern dari ES6. Bentuknya lebih ringkas menggunakan tanda panah (=>).
// // Sama seperti Expression, function ini tidak mengalami hoisting (harus deklarasi dulu baru panggil).
const salamDariBinjay = () => {
  console.log("SALAMM.. BUK BUK BUK BUK BUK!");
};

salamDariBinjay();

