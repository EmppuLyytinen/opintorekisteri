const express = require('express');
const router = express.Router();
const user = require('../models/user_model');

router.post('/', (req, res) => {
    user.add(req.body, (err, result) => {
        if(err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json(result);
    });
});
module.exports = router;