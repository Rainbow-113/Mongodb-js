

const { MongoClient } = require('mongodb')
let dbConnection//lưu kết nối tới db mongo
// ở đây đang là kết nối với mongo atlat(mongo onl)
// muốn kết nối với mongo local trên máy cần thay uir bằng cái này nhé :  mongodb://localhost:27017/
let uir = 'mongodb+srv://nguyenvanddan113_db_user:D%40n2005113@cluster0.5eezoni.mongodb.net/?appName=Cluster0'
module.exports = {
 connectToDb: (cb) => {
  MongoClient.connect(uir)
   .then((bienketnoi) => {
    dbConnection = bienketnoi.db()
    return cb()
   })
   .catch(err => {
    console.log(err)
    return cb(err)
   })
 },

 getDb: () => dbConnection //Khi gọi getDb() thì trả về dbConnection
}