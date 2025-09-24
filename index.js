

const express = require("express");
const cors = require("cors");
const app = express();
const sqlite3=require("sqlite3");
const path=require("path");

const dbPath=path.resolve(__dirname,"./todo.db")

const db=new sqlite3.Database(dbPath,(err)=>{
    if(err){
        console.log("Database Error Intialzation ",err)
    }else{
        console.log("Database is SuccessFully connected")
    }
    
})

db.run(
     `Create table IF NOT EXISTS todo(
     id INTEGER,
     text TEXT NOT NULL)`
)


app.use(express.json());
app.use(cors())



app.get("/todo", (req, res) => {
    const query=`SELECT * FROM todo`

    db.all(query,[],(err,row)=>{
        if(err){
            res.send("Error: ",err)
        }else{
            res.send(row)
        }

    })


})
app.post("/post", (req, res) => {
    const { id, text } = req.body;
    if (id && text) {
        const sqlquery=`INSERT INTO todo (id,text) Values(? ,?)`
        const param=[id,text]
        db.run(sqlquery,param,(err)=>{
            if(err){
                res.send(err)

            }else{
                res.send(this.lastId)
            }

        })
        res.send("Todo is Successfully added")
    } else {
        res.send("failed to todo add")
    }

})



app.put("/update", (req, res) => {
    const { id, text } = req.body;
    
    const query=`UPDATE todo SET  text=?  where id=?`
   const parm=[text,id]
    db.run(
        query,parm,(err)=>{
            if(err){
                res.send("Error",err)
            }else{
                res.send("Update")
            }

        }
    )
   
  
 


})





app.delete("/delete/:id", (req, res) => {

    const id = req.params.id
    
    db.run(`DELETE FROM todo WHERE id=?`,[id],(err)=>{
        if(err){
            res.send("error",err)
        }else{
            res.send("deleted")
        }
    
 })

})











app.listen(3000, () => {


    console.log("Server is running  http://localport:3000/")


})


