import React from "react";

//1. SCOPE
export const CekAbsen = () => {
  let siswa = "Budi";
  console.log(siswa); 
}// Ini error, gimana caranya supaya nama Budi muncul di console?

// 2. Masalah Block Scope
export const CekHadiah = () => {
  let menang = true;
  if (menang == true) {
    let hadiah = "Laptop";
    console.log(hadiah);
  }
};
// Ini juga error, fix dan jelaskan secara singkat!

// 3. Masalah Hoisting
PanggilAku();
export const PanggilAku = () => {
  console.log("Halo, aku kepanggil!");
}; 
// Kok gak jalan? Padahal udah dipanggil.
//fix dan jelaskan secara singkat!
