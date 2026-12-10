const express = require('express');
const mysql = require('mysql2/promise');
const port = 3000;
const app = express();
 
app.use(express.json());
 
const dbpool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'rock_zenekarok_70s',
    port: '3307'
})
app.get('/zenekarok', async(req, res) =>{
    const [rows] = await dbpool.query(
        'SELECT * FROM zenekarok'
    )
    try {
        res.status(200).json(rows).send("sikerült lekérdezni az adatokat")
    } catch (error) {
        res.status(500).json().send("adatbázis lekérdezés hiba")
    }
    
})
app.listen(port, () =>{
    console.log(`http://localhost:${port}`)
});