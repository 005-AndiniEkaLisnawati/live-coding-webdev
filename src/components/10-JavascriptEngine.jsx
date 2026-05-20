export const CallStack = () => {
  function a() {
    b();
  }

  function b() {
    c();
  }

  function c() {
    document.getElementById("output").innerHTML = "Halo";
  }

  return (
    <div>
      <h1>Contoh Call Stack</h1>
 
      <h1>
        OUTPUT: <span id="output"></span>
      </h1>

      <button onClick={a}>
        Jalankan Function
      </button>
    </div>
  );
}


// // CONTOH STACK OVERFLOW
// function loop() { 
//     console.log("function loop jalan!")
//     loop(); // memanggil diri sendiri
// }

// loop(); // Stack Overflow! => error karena call stack penuh, karena function loop terus memanggil dirinya sendiri tanpa henti.