import authConfigs from "../config/auth.config.js";

export const validateUser = (req, res, next) => {
  const token = req.cookies["user-token"];
  if (!token) {
    return res.status(401).json({
      message: "Please login first",
    });
  }

  const decode = authConfigs.decodeToken(token);
  if (decode === null) {
    return res.status(401).json({
      message: "invalid or expired token",
    });
  }

  req.user = {
    email: decode.email,
    id: decode.id,
  };

  next();
};
