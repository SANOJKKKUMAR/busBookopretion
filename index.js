// //creare user seets table  colu name username , email
// //create table busAvleble columen name set avleble seet adn payment

// const e = require("express");
// const express = require("express");
// const mysql = require('mysql2/promise');

// const app = express();
// app.use(express.json());


// async function intDB() {
//    try{
//      const DB = await mysql.createConnection({
//         user : "root",
//         host :"localhost",
//         password : "Sanoj@500r7"

//     }
// )

// await DB.execute(
//     "create database  if not exists BusBookuser"
// );
//  await DB.changeUser({database :  "BusBookuser"});

// //   await DB.execute(
// //     "create table if not exists Users(id int AUTO_INCREMENT  primary key,name varchar(40),email varchar(50) unique)"
// // )
   
// // await DB.execute(
// //     "create table if not exists busAvailable( id int AUTO_INCREMENT  primary key, seatAvailable int , payment decimal(10,2))"
// // )
    

// await DB.execute(
//   "CREATE TABLE IF NOT EXISTS Users(id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(40), email VARCHAR(50) UNIQUE)"
// );

// await DB.execute(
//   "CREATE TABLE IF NOT EXISTS busAvailable(id INT AUTO_INCREMENT PRIMARY KEY, seatAvailable INT, payment DECIMAL(10,2))"
// );


//     console.log("table creted secsesfully");
//     return DB;
    
// }
// catch(eror){
//     console.log("plese chack sql code ",  eror);
// }

//    }


//    async  function getDB(){
//     const DB =mysql.createConnection({
//         user : "root",
//         host :"localhost",
//         password : "Sanoj@500r7",
//         database: "BusBookuser"

//     })
//     return DB;
//    } 
// app.get("/user",async (req,res)=>{
//  try{
//    const DB = await getDB();
// const [d] =   await DB.execute(
//     "select * from users"
//   );

//   res.json(d)
//  }
//  catch(eror){
//   res.send(500).json({message : eror });
//  }
// })



// app.post("/user", async (req,res)=>{
//  try{
//    const {name, email} = req.body;
//   const DB = await getDB();
//    await DB.execute(
//     "insert into Users(name,email) values(? ,?)",[name,email]
//    )
//   res.send("insert secseyfully");
//   console.log("inserted in user table");
//  }

// catch(eror){
//   console.log("eror" + eror);
// }
  
// })

// //"CREATE TABLE IF NOT EXISTS busAvailable(id INT AUTO_INCREMENT PRIMARY KEY, seatAvailable INT, payment DECIMAL(10,2))"

// app.post("/buschack",async (req,res)=>{
//   try{
//     const DB = await getDB();
//   const {seatAvailable ,payment} = req.body;
//    await DB.execute(
//     "insert into busAvailable(seatAvailable , payment) values(?,?)",[seatAvailable ,payment]
//    )
// console.log("insert data in busavleble table");
// res.send("inserted");
//   }
//   catch(eror){
//     res.send(500).json({message : eror});
//   }
// })

// app.get("/buschack", async(req,res)=>{
// try{
//     const DB = await getDB();

//  const [d] = await DB.execute(
//     "select *  from busAvailable  where payment >4"
//   )
//   res.json(d);
// }
// catch(eror){
// res.send(500).json({message : eror});
// }
// })

//    intDB();

//    app.get("/",(req,res)=>{
//     res.send("this is home page");
//    });

//    app.listen(3000,()=>{
//     console.log("server run at http://localhost/3000");

//    })