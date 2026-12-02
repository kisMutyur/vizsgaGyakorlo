const express = require('express');
const mysql = require('mysql2/promise');
const port = 3000;
const app = express();
 
app.use(express.json());
 

const dbpool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'naprendszer',
    port: '3307'
})
 
app.get('/bolygok', async(req, res) =>{
    const [rows] = await dbpool.query(
        'SELECT * FROM bolygok'
    )
    try {
        res.status(200).json(rows).send("")
    } catch (error) {
        res.status(500).json().send("adatbázis lekérdezés hiba")
    }
    
})
 
app.delete('/torles/:id', async(req, res)=>{
  const { id } = req.params;
   // const [rows] = await dbpool.query(
      // 'DELETE FROM bolygok WHERE bolygo_id =?',
//)
const sql = "delete from bolygok where bolygo_id = ?";

    try {
    res.status(200).send("sikeres törlés")
    } catch (error) {
        res.status(404).send("nincs ilyen bolygó az adatbázisban")
    }
});
app.post('/ujbolygo', async(req, res) =>
    {
       keresettszoveg = req.params.q;
        const [rows] = await dbpool.query(`insert into `)

    })
app.listen(port, () =>{
    console.log(`http://localhost:${port}`)
});