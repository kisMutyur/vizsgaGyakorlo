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
    
});
app.get('/zenekarok', async(req, res) =>{
        const [rows] = await dbpool.query(
            'SELECT * FROM zenekarok'
        )
        try {
            res.status(200).json(rows).send("sikerült lekérdezni az adatokat")
        } catch (error) {
            res.status(500).json().send("adatbázis lekérdezés hiba")
        }
});
app.post('/ujzenekar', async (req, res) => {
    const zenekaradat = req.body
    if (zenekaradat.nev === undefined ||zenekaradat.tipus_id === undefined ||zenekaradat.orszag === undefined||zenekaradat.varos === undefined||zenekaradat.aktiv_evek === undefined||zenekaradat.tagok === undefined||zenekaradat.legsikeresebb_album === undefined||zenekaradat.kep_url === undefined) {
        return res.status(400).json({ error: ' kötelező adatok hiányoznak!' });
      }
      const adatok = [
        zenekaradat.id, zenekaradat.nev, zenekaradat.tipus_id, zenekaradat.orszag, zenekaradatvaros, zenekaradataktiv_evek, zenekaradat.tagok, zenekaradat.legsikeresebb_album, zenekaradat.kep_url
      ];
   const query = `INSERT INTO zenekarok
      (nev, tipus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url)
      VALUES ( ?, ?, ?, ?, ?, ?, ?, ?)`

db.query(query, adatok, (err, result) => {
    if (err) {
      return res.status(500).json({ error: 'Adatbázis hiba történt.' });
    }
    res.status(201).json({ message: 'Sikeres beszúrás!', result: result });
  });
}); 

app.listen(port, () =>{
    console.log(`http://localhost:${port}`)});
