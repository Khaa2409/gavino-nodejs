module.exports = (req, res, next) => {

    if (!req.session.id_admin) {

        return res.redirect("/admin/login");

    }

    next();

};