const db = require("../config/db");
const fs = require("fs");
const path = require("path");

// ===============================
// Login Page
// ===============================
exports.loginPage = (req, res) => {
    res.render("admin/login");
};

// ===============================
// Dashboard
// ===============================
exports.dashboard = (req, res) => {

    const sql = `
        SELECT *
        FROM product
        ORDER BY id_produk DESC
    `;

    db.query(sql, (err, products) => {

        if (err) {
            console.error("Database Error:", err);
            return res.status(500).send("Terjadi kesalahan pada database.");
        }

        res.render("admin/dashboard", {
            products
        });

    });

};

// ===============================
// Add Product Page
// ===============================
exports.addProductPage = (req, res) => {
    res.render("admin/add_product");
};

// ===============================
// Edit Product Page
// ===============================
exports.editProductPage = (req, res) => {

    const id = req.params.id;

    const sql = `
        SELECT *
        FROM product
        WHERE id_produk = ?
    `;

    db.query(sql, [id], (err, results) => {

        if (err) {
            console.error(err);
            return res.status(500).send("Database Error");
        }

        if (results.length === 0) {
            return res.send("Produk tidak ditemukan.");
        }

        res.render("admin/edit_product", {
            product: results[0]
        });

    });

};

// ===============================
// Simpan Produk
// ===============================
exports.storeProduct = (req, res) => {

    const {

        nama_produk,
        harga,
        volume,
        stok,
        deskripsi

    } = req.body;

    const gambar = req.file.filename;

    // Untuk sementara gunakan id_admin = 1
    const id_admin = 1;
    const sql = `
        INSERT INTO product
        (
            id_admin,
            nama_produk,
            harga,
            volume,
            stok,
            deskripsi,
            gambar
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            id_admin,
            nama_produk,
            harga,
            volume,
            stok,
            deskripsi,
            gambar
        ],
        (err) => {

            if (err) {
                console.error(err);
                return res.status(500).send("Gagal menyimpan produk.");
            }
            res.redirect("/admin/dashboard");
        }
    );
};

// ===============================
// Update Product
// ===============================
exports.updateProduct = (req, res) => {

    const id = req.params.id;

    const {
        nama_produk,
        harga,
        volume,
        stok,
        deskripsi
    } = req.body;

    // Cari data lama
    db.query(
        "SELECT * FROM product WHERE id_produk = ?",
        [id],
        (err, results) => {

            if (err) {
                console.error(err);
                return res.status(500).send("Database Error");
            }

            if (results.length === 0) {
                return res.send("Produk tidak ditemukan.");
            }

            const oldProduct = results[0];

            let gambar = oldProduct.gambar;

            // Jika upload gambar baru
            if (req.file) {

                // Hapus gambar lama
                const oldPath = path.join(
                    __dirname,
                    "../public/upload",
                    oldProduct.gambar
                );

                if (fs.existsSync(oldPath)) {
                    fs.unlinkSync(oldPath);
                }

                gambar = req.file.filename;
            }

            const sql = `
                UPDATE product
                SET
                    nama_produk=?,
                    harga=?,
                    volume=?,
                    stok=?,
                    deskripsi=?,
                    gambar=?
                WHERE id_produk=?
            `;

            db.query(
                sql,
                [
                    nama_produk,
                    harga,
                    volume,
                    stok,
                    deskripsi,
                    gambar,
                    id
                ],
                (err) => {

                    if (err) {
                        console.error(err);
                        return res.status(500).send("Gagal update.");
                    }

                    res.redirect("/admin/dashboard");

                }
            );

        }
    );

};

// ===============================
// Delete Product
// ===============================
exports.deleteProduct = (req, res) => {

    const id = req.params.id;

    db.query(
        "SELECT * FROM product WHERE id_produk = ?",
        [id],
        (err, results) => {

            if (err) {
                console.error(err);
                return res.status(500).send("Database Error");
            }

            if (results.length === 0) {
                return res.send("Produk tidak ditemukan.");
            }

            const product = results[0];

            const imagePath = path.join(
                __dirname,
                "../public/upload",
                product.gambar
            );

            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }

            db.query(
                "DELETE FROM product WHERE id_produk = ?",
                [id],
                (err) => {

                    if (err) {
                        console.error(err);
                        return res.status(500).send("Gagal menghapus produk.");
                    }

                    res.redirect("/admin/dashboard");

                }
            );

        }
    );

};

// ===============================
// Login
// ===============================
exports.login = (req, res) => {

    const { username, password } = req.body;

    const sql = `
        SELECT *
        FROM admin
        WHERE username = ?
        AND password = ?
    `;

    db.query(
        sql,
        [username, password],
        (err, results) => {

            if (err) {

                console.error(err);

                return res.status(500).send("Database Error");

            }

            if (results.length === 0) {

                return res.render("admin/login", {
                    error: "Username atau Password salah!"
                });

            }

            req.session.id_admin = results[0].id_admin;
            req.session.username = results[0].username;

            res.redirect("/admin/dashboard");

        }
    );

};

// ===============================
// Logout
// ===============================
exports.logout = (req, res) => {

    req.session.destroy((err) => {

        if (err) {
            console.error(err);
            return res.status(500).send("Logout gagal");
        }

        res.redirect("/admin/login");

    });

};