const db = require("../config/db");

// ===============================
// Home
// ===============================

exports.home = (req, res) => {

    const sql = `
        SELECT *
        FROM product
        ORDER BY created_at DESC
        LIMIT 3
    `;

    db.query(sql, (err, products) => {

        if (err) {
            console.error(err);
            return res.status(500).send("Terjadi kesalahan pada database.");
        }

        res.render("visitor/index", {
            products
        });

    });

};

// ===============================
// Catalog
// ===============================

exports.catalog = (req, res) => {

    const search = req.query.search || "";
    const price = req.query.price || 1000000;
    const status = req.query.status || "";

    let sql = `
        SELECT *
        FROM product
        WHERE harga <= ?
    `;

    const values = [price];

    if (search !== "") {

        sql += " AND nama_produk LIKE ?";
        values.push(`%${search}%`);

    }

    if (status === "ready") {

        sql += " AND stok > 0";

    }

    if (status === "out") {

        sql += " AND stok = 0";

    }

    sql += " ORDER BY created_at DESC";

    db.query(sql, values, (err, products) => {

        if (err) {

            console.error(err);

            return res.status(500).send(
                "Terjadi kesalahan pada database."
            );

        }

        res.render("visitor/catalog", {
            products,
            search,
            price,
            status
        });

    });
};

// ===============================
// Detail Product
// ===============================

exports.detail = (req, res) => {

    const id = req.params.id;

    const sql = `
        SELECT *
        FROM product
        WHERE id_produk = ?
    `;

    db.query(sql, [id], (err, results) => {

        if (err) {

            console.error(err);

            return res.status(500).send(
                "Terjadi kesalahan pada database."
            );

        }

        if (results.length === 0) {

            return res.render("visitor/detail", {
                product: null
            });

        }

        res.render("visitor/detail", {
            product: results[0]
        });

    });

};