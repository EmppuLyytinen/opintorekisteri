const db = require('../databasee');
const bcrypt = require('bcryptjs');

const user = {
    add(data, callback) {
        bcrypt.hash(data.password, 10, (err, hash) => {
            if(err) {
                return callback(err);
            }

            db.query(
                'INSERT INTO user (username, fname, password) VALUES (?, ?, ?)',
                [data.username, data.fname, hash],
                callback
            );
        });
    }
};
module.exports = user;