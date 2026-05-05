export const TanpaRak = () => {
  const sepatu1 = "Sneakers";
  const sepatu2 = "Boots";
  const sepatu3 = "Sandal";

  return (
    <div>
      <h2>Tanpa Rak</h2>
      <p>{sepatu1}</p>
      <p>{sepatu2}</p>
      <p>{sepatu3}</p>    
    </div>
  );
};

export const DenganRak = () => {
  const rakSepatu = ["Sneakers", "Boots", "Sandal", "Loafers", "Heels"];
 
  return (
    <div>
      <h2>Dengan Rak</h2>
   {rakSepatu.map((item, index) => (
        <ul>
          <li key={index}>{item}</li>
        </ul>
   ))}
    </div>
  );
};  


 export const RakToko = () => {
  const rakSepatu = [
    { nama: "Sneakers", ukuran: 42 },
    { nama: "Boots", ukuran: 40 },
    { nama: "Sandal", ukuran: 38 },
    { nama: "Loafers", ukuran: 41 },
    { nama: "Heels", ukuran: 39 }
  ]

 return (
  <>
  <p>{rakSepatu[0].ukuran}</p>
  </>
 )
}