module.exports = (err, req, res, next) => {
  console.error(err);

  res.status(err.statusCode || 500).json({
    is_success: false,
    official_email: process.env.OFFICIAL_EMAIL || "raman3914.beai23@chitkara.edu.in",
    error: err.message || "Internal Server Error"
  });
};
