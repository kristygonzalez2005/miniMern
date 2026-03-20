import express from "express"
import cors from "cors"


import taskroutes from  "./task.router.js";

const app = express()
app.use(cors())
app.use(express.json())

app.get("/api/health",(req,res)=>{
    res.json({ok: true,Message:"API corriendo"})
})
app.use("/api/task/",taskroutes)

export default app;