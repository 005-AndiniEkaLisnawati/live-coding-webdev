// Dot Notation Object (.)
// cara javascript mengakses properti atau method dari sebuah objek menggunakan tanda titik (.)
export const DemooObject = () => {
   const user =
   {
    username: "john_doe",
    followers: 150,
    following: 75,
    alamat: { //Nested Object
      jalan: "Jl. Merdeka No. 123",
      kota: "Jakarta",
      negara: "Indonesia"
    }
   }
    return (
      <>
        <h1>Instagram Profile</h1>
        <p>Username: {user.username}</p>
        <p>Followers: {user.followers}</p>
        <p>Following: {user.following}</p>
        <h2>Alamat</h2>
        <p>Jalan: {user.alamat.jalan}</p>
        <p>Kota: {user.alamat.kota}</p>
        <p>Negara: {user.alamat.negara}</p>
      </>
    )
}

// Object Method
// fungsi yang didefinisikan di dalam objek disebut method. Method dapat digunakan untuk melakukan operasi atau manipulasi data yang terkait dengan objek tersebut. 
// Method dapat mengakses properti lain dalam objek menggunakan kata kunci this.
export const DemoMethod = () => {
  const user = { 
    username: "john_doe",
    followers: 1000,
    totalLikes: 500,

    getEngagementRate: function() { 
      return (this.totalLikes / this.followers) * 100;
    }
  }

  return (
    <>
      <h1>Engagement Rate</h1>
      <h1>jumlah likes: {user.totalLikes}</h1>
      <p>Jumlah Followers: {user.followers}</p>
      <p>{user.getEngagementRate()}%</p>
    </>
  )
}
