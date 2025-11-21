const {MongoClient}=require("mongodb")
const url='mongodb://localhost:27017/codeZoneCourses'
let DBConnection
module.exports={
    connectToDB:(cb)=>
    {
      MongoClient.connect(url).then((client)=>
    {
        DBConnection=client.db()
        return cb()
    }).catch(err=>
    {
        console.log("Error : ",err)
        return cb(err)
    }
    )
    },
    getDB:()=>DBConnection
}