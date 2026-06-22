import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config.js";
import { User } from "../db.js";

async function authMiddlware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(403).json({
      message: "you are not signed in or wrong token",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(403).json({
        message: "User not found",
      });
    }

    req.userId = user._id;
    next();
  } catch (error) {
        return res.status(403).json({
            message: "invalid token"
        })
  }
}

export default authMiddlware;

// first check whether user has sent any valid token or not
//decode
// third check whether user exist or not
// if the id of the user === decode.value then set id in req.body
// and call next
