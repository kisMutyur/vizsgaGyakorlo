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
    res.status(200).json("sikeres törlés")
    } catch (error) {
        res.status(404).send("nincs ilyen bolygó az adatbázisban")
    }
});
app.post('/api/ujbolygo', (req, res) => {
    const b = req.body;
   
    if (!b.neve) {
      return res.status(400).json({ error: 'A név megadása kötelező!' });
    }
    const sql = `INSERT INTO bolygok
      (bolygo_id, neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    const adatok = [
      b.bolygo_id || null, b.neve, b.tipus_id, b.tomeg, b.egyenlitori_sugar,
      b.holdak_szama, b.nap_tavolsag, b.fold_tavolsag, b.leiras
    ];
    db.query(sql, adatok, (err, result) => {
      if (err) {
        return res.status(500).json({ error: 'Adatbázis hiba történt.' });
      }
      res.status(201).json({ message: 'Sikeres beszúrás!', result: result });
    });

  });

 app.get('/tipusok', async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM bolygo_tipusok'
        );

        res.status(200).json({
    message: 'Sikeres lekérdezés',
    data: rows
});
    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: 'Adatbázis hiba'
        });
    }
});
 
app.listen(port, () =>{
    console.log(`http://localhost:${port}`)
});