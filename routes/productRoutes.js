const express = require("express")

const router = express.Router()

router.get("/",(req,res)=>{
    res.send("Fetching all products")
})
router.get("/:id",(req,res)=>{
    const id = parseInt(req.params.id)
    res.send(`Fetching product with ID: ${id}`)
})
router.post("/",(req,res)=>{
    res.send("Fetching all products")
})

module.exports = router;