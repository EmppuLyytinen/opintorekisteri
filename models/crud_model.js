const db = require('../databasee');

function createModel(table, id, fields) {
    return {
        getAll(callback) {
            db.query(`SELECT * FROM ${table}`, callback);
        },

        getById(value, callback) {
            db.query(
                `SELECT * FROM ${table} WHERE ${id} = ?`,
                [value], callback
            );
        },

        add(data, callback) {
            const values = fields.map(field => data[field]);
            const placeholders = fields.map(() => '?').join(', ');

            db.query(
                `INSERT INTO ${table} (${fields.join(', ')})
                 VALUES (${placeholders})`,
                values, callback
            );
        },

        update(value, data, callback) {
            const values = fields.map(field => data[field]);
            const columns = fields.map(field => `${field} = ?`);

            db.query(
                `UPDATE ${table} SET ${columns.join(', ')}
                 WHERE ${id} = ?`,
                [...values, value], callback
            );
        },

        delete(value, callback) {
            db.query(
                `DELETE FROM ${table} WHERE ${id} = ?`,
                [value], callback
            );
        }
    };
}
module.exports = {
    opiskelija: createModel(
        'opiskelija', 'idOpiskelija',
        ['Etunimi', 'Sukunimi', 'Osoite', 'Luokkatunnus']
    ),

    opintojakso: createModel(
        'opintojakso', 'idOpintojakso',
        ['Koodi', 'Laajuus', 'Nimi']
    ),

    arviointi: createModel(
        'arviointi', 'idArviointi',
        ['Paivamaara', 'Arvosana', 'idOpiskelija', 'idOpintojakso']
    )
};
module.exports.book = createModel(
    'bookborrower.book', 'id_book',
    ['name', 'author', 'isbn']
);

module.exports.borrower = createModel(
    'bookborrower.borrower', 'id_borrower',
    ['fname', 'lname', 'streetaddress']
);