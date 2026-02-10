const VALID_KEYS = ["fibonacci", "prime", "lcm", "hcf", "AI"];

const isPositiveInteger = (n) =>
  Number.isInteger(n) && n >= 0;

const isIntegerArray = (arr) =>
  Array.isArray(arr) &&
  arr.length > 0 &&
  arr.every((n) => Number.isInteger(n));

exports.validateBFHLRequest = (req, res, next) => {
  const body = req.body;

  if (!body || typeof body !== "object") {
    return res.status(400).json({
      is_success: false,
      official_email: process.env.OFFICIAL_EMAIL,
      error: "Request body must be a valid JSON object"
    });
  }

  const keys = Object.keys(body);

  if (keys.length !== 1) {
    return res.status(400).json({
      is_success: false,
      official_email: process.env.OFFICIAL_EMAIL,
      error: "Exactly one input key is required"
    });
  }

  const key = keys[0];
  const value = body[key];

  if (!VALID_KEYS.includes(key)) {
    return res.status(422).json({
      is_success: false,
      official_email: process.env.OFFICIAL_EMAIL,
      error: "Invalid operation key"
    });
  }

  // 4️⃣ Value validation per key
  switch (key) {
    case "fibonacci":
      if (!isPositiveInteger(value)) {
        return res.status(422).json({
          is_success: false,
          official_email: process.env.OFFICIAL_EMAIL,
          error: "Fibonacci value must be a non-negative integer"
        });
      }
      break;

    case "prime":
    case "lcm":
    case "hcf":
      if (!isIntegerArray(value)) {
        return res.status(422).json({
          is_success: false,
          official_email: process.env.OFFICIAL_EMAIL,
          error: `${key} must be a non-empty integer array`
        });
      }
      break;

    case "AI":
      if (typeof value !== "string" || value.trim() === "") {
        return res.status(422).json({
          is_success: false,
          official_email: process.env.OFFICIAL_EMAIL,
          error: "AI input must be a non-empty string"
        });
      }
      break;
  }

  next();
};
