const { fibonacci, getPrimes, lcm, hcf } = require("../utils/math");
const { askAI } = require("../services/ai_service");

const OFFICIAL_EMAIL = process.env.OFFICIAL_EMAIL;

exports.handleBFHL = async (req, res, next) => {
  try {
    const key = Object.keys(req.body)[0];
    const value = req.body[key];

    let result;

    switch (key) {
      case "fibonacci":
        result = fibonacci(value);
        break;

      case "prime":
        result = getPrimes(value);
        break;

      case "lcm":
        result = lcm(value);
        break;

      case "hcf":
        result = hcf(value);
        break;

      case "AI":
        result = await askAI(value);
        break;

      default:
        return res.status(400).json({
          is_success: false,
          official_email: OFFICIAL_EMAIL,
          error: "Unsupported operation"
        });
    }

    return res.status(200).json({
      is_success: true,
      official_email: OFFICIAL_EMAIL,
      data: result
    });
  } catch (error) {
    next(error);
  }
};
