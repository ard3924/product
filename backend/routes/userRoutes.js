const express = require('express');
const router = express.Router();
const userModel = require('../model/userModel');
const jwt = require('jsonwebtoken');
router.use(express.json());
router.use(express.urlencoded({ extended: true }));
//post data
router.post('/login', async (req, res) => {
        const user = await userModel.findOne({ email: req.body.email });
        if (!user) {
            return res.status(404).send({ message: "User not found" })
        }
        try {
            if (user.password === req.body.password) {
                const payload={ email: req.body.email,password: req.body.password };//assinging payload
                const token = jwt.sign(payload, "secret"); //generating token
                res.status(200).send({ message: "Login Successfull", token: token });
            } 
        }
       
    catch (error) {
        console.error(error)
        res.status(500).send({message:"error"});
    }
})
module.exports = router;



