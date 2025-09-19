//import
const express = require("express")
require('./connection')
var stdmodel = require('./models/student')  //importing model
var cors = require('cors')

const app = express()

//middleware
app.use(express.json())
app.use(cors())

//api create
app.get("/", (req, res) => {
    res.send("Hello World")
})

//trial
app.get("/trial", (req, res) => {
    res.send("This is a trial page")
})

//add api
app.post("/add", async (req, res) => {
    try {
        await stdmodel(req.body).save()
        res.send("data added")
    }
    catch (error) {
        console.log(error)
    }
})

//view api
app.get("/view", async (req, res) => {

    try {
        var data = await stdmodel.find()
        res.send(data)
    }
    catch (error) {
        console.log(error)
    }

})

//update findByIdAndUpdate
app.put("/update/:id", async (req, res) => {
    try {
        await stdmodel.findByIdAndUpdate(req.params.id, req.body)
        res.send("data updated", req.body)
    }
    catch (error) {
        console.log(error)
    }
})

//delete findByIdAndDelete
app.delete("/delete/:id", async (req, res) => {
    try {
        await stdmodel.findByIdAndDelete(req.params.id)
        res.send("data deleted")
    }
    catch (error) {
        console.log(error)
    }
})

//port setting
app.listen(3005, () => {
    console.log("Server is running on port 3005")
})