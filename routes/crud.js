const express = require('express');
const router = express.Router();
const models = require('../models/crud_model');

function respond(res, err, result, status = 200) {
    if(err) {
        return res.status(500).json({ error: err.message });
    }

    res.status(status).json(result);
}

for(const [table, model] of Object.entries(models)) {
    router.get(`/${table}`, (req, res) => {
        model.getAll((err, result) => {
            respond(res, err, result);
        });
    });
    router.get(`/${table}/:id`, (req, res) => {
        model.getById(req.params.id, (err, result) => {
            respond(res, err, result);
        });
});
    router.post(`/${table}`, (req, res) => {
        model.add(req.body, (err, result) => {
            respond(res, err, result, 201);});
});
    router.put(`/${table}/:id`, (req, res) => {
        model.update(req.params.id, req.body, (err, result) => {
            respond(res, err, result);
});
    });
    router.delete(`/${table}/:id`, (req, res) => {
        model.delete(req.params.id, (err, result) => {
            respond(res, err, result);
});
});
}

module.exports = router;