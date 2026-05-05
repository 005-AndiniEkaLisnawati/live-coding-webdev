import React from "react";
// let sekolah = "SMK LETRIS";  //GLOBAL SCOPE
export const Scope = () => {
  let sekolah = "SMK Letris"; // function scope
  return (
    <>
      <h1>scope</h1>
      <p>{sekolah}</p> // berhasil
    </>
  );
};

export const BlockScope = () => {
    let status = true;

    if(status == true){
        var a = 10; //variable a itu bisa bocor kemana saja
        // let b = 20 //variable b hanya bisa diakses di dalam pengkondisian
    }
    return(
        <>
            <h1>Block Scope</h1>
            <p>var : {a}</p> // berhasil
            {/* <p>let : {b}</p> // error karena adanya TDZ (temporal dead zone) sebagai pembatas */}
        </>
    )
}