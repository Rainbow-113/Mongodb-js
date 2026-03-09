const express = require('express')
const { connectToDb, getDb } = require('./db');
const { ObjectId } = require('mongodb');
const app = express()
app.use(express.json())//server đọc được dữ liệu json và clien gửi lên 

//db connection
let db

connectToDb((err) => {
 if (!err) {
  app.listen(3000, () => {
   console.log("Chương trình đang chạy và chờ đợi kết nối...");
  });
  db = getDb()
 }
});
//lấy tất cả các documment trong db
app.get('/product', (req, res) => {

 const page = req.query.p || 0 // req.query là chưa các tham số sau dấu hỏi chấm trên url nhé 
 const ProductPage = 4

 let product = []

 db.collection('Products').createIndex({ Price: 1 })

 db.collection('Products')
  .find()
  .sort({ Price: 1 })
  .skip(page * ProductPage)
  .limit(ProductPage)
  .toArray()
  .then((bienketnoi) => {
   res.status(200).json(bienketnoi)
  })
  .catch(() => {
   res.status(500).json({ error: 'could not fetch' })
  })
})
//lấy 1 document trong db
app.get('/product/:id', (req, res) => {
 if (ObjectId.isValid(req.params.id)) {
  db.collection('Products')
   .findOne({ _id: new ObjectId(req.params.id) })
   .then(doc => {
    res.status(200).json(doc)
   })
   .catch(err => {
    res.status(500).json({ error: 'could not fefch the doccument' })
   })

 } else {
  res.status(200).json({ error: 'could not fetch di' })
 }
})
//insert
app.post('/product', (req, res) => {
 const product = req.body;
 db.collection('Products')
  .insertOne(product)
  .then(result => {
   res.status(201).json(result)
  })
  .catch(err => {
   res.status(500).json({ error: 'could not post Product ' })
  })
})
//
app.delete('/product/:id', (req, res) => {
 if (ObjectId.isValid(req.params.id)) {
  db.collection('Products')
   .deleteOne({ _id: new ObjectId(req.params.id) })
   .then(result => {
    res.status(200).json(result)
   })
   .catch(err => {
    res.status(500).json({ error: 'COLUD not detele the document' })
   })
 } else {
  res.status(200).json({ error: 'not valid doc id' })
 }
})
//
app.patch('/product/:id', (req, res) => {
 const update = req.body
 if (ObjectId.isValid(req.params.id)) {
  db.collection('Products')
   .updateOne({ _id: new ObjectId(req.params.id) }, { $set: update })
   .then(result => {
    res.status(200).json(result)
   })
   .catch(err => {
    res.status(200).json({ error: 'could not update the documment' })
   })
 } else {
  res.status(200).json({ error: 'could not the id' })
 }
})