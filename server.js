const express = require("express");
const app = express();
const router = express.Router();
const Router = require("../Router/UserRouter");

app.use(express.json());



router.get("/login" , (req, res) => {
    console.log("get routes")
    res.send("helloo world")
})

app.use("/api", Router);


app.listen(3000, ()=> {
    console.log("server runing on 3000 port")
})