const express = require('express') //buat manggil express mengansung libriray express
const mysql = require('mysql2')
const cors = require('cors')
const bodyParser = require('body-parser')

const app = express() //supaya bisa langsung memanggil seluruh funtion dalam express dengan lebih singkat
const PORT = 3000 // API js dijalanin di port 3000

//midleware
//memberikan akses dari frontend & JSON
app.use(cors()) // supaya bisa akses dari luar 
app.use(bodyParser.json()) //supaya bisa baca file js

//konfigurasi ke DB
const db = mysql.createConnection({  //percobaan koneksi mysql
    host: 'localhost', 
    user: 'root',
    password: '',
    database: 'mahasiswa_icha'
})
//kalau terjadi error dan tidak error biar bisa tau, muncul di console log
db.connect((error)=>{
    if(error){
        console.error('Gagal koneksi:', error)
        return
    }
    console.log('Terhubung ke mysql')
})

//Routing get (ini harus diatas nya server) fungsi crud disini
app.get('/api/mahasiswa', (req,res)=>{
    const sql ='SELECT * FROM mahasiswa' //kalau panggil sql nanti menampilkan seluruh data tabel mahasiswa
    db.query(sql, (error, results) => {
        if(error) return res.status(500).json({error: error.message})
            res.json(results)
    })
})

//create
app.post('/api/mahasiswa', (req, res)=>{
    const {nama, nim, fakultas} = req.body
    const sql = 'INSERT INTO mahasiswa  (nama, nim, fakultas) VALUES(?,?,?)' //pengisian nanti langsung pakai js, ini nanti jadi bisa ke isi waktu btn submit

    db.query(sql, [nama, nim, fakultas],(error,results)=>{
        if(error) return res.status(500).json({error: error.message})
        res.json({message: 'Data Berhasil Ditambahkan', id:results.insertId})
    })
})

//update
app.put('/api/mahasiswa/:id',(req, res)=>{
    const {id} = req.params
    const {nama, nim, fakultas} = req.body;
    const sql = 'UPDATE mahasiswa SET nama = ?, nim = ?, fakultas = ? WHERE id = ?'
    
    db.query(sql,[nama, nim, fakultas, id], (error, results)=>{
        if(error) return res.status(500).json
        ({error: error.message})
        res.json({message: 'Data berhasil diupdate'})
    })
})

//delete
app.delete('/api/mahasiswa/:id', (req,res)=>{
    const {id} = req.params
    const sql = 'DELETE FROM mahasiswa WHERE id = ?'

    db.query(sql, [id], (error, results)=>{
        if(error) return res.status(500).json({error: error.message})
            res.json({message: 'Data berhasil dihapus'})
    })
})


//jalankan server 
app.listen(PORT, ()=>{
    console.log(`Server API berjalan di http://localhost:${PORT}`) //kalau pakai ` bisa otomatis dibaca jadi skrip
})

