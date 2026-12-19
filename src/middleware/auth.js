exports.harusLogin = (req, res, next) => {
  if (!req.session.user) return res.redirect('/login');
  next();
};

exports.harusAdmin = (req, res, next) => {
  if (!req.session.user || req.session.user.role !== 'admin') {
    return res.redirect('/admin/login');
  }
  next();
};