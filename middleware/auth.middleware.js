import jwt from "jsonwebtoken";

export const protectRoute = async (req, res, next) => {
  try {
    // get token from headers
    const token = req.headers.authorization;

    // check token exists
    if (!token) {
      return res.status(401).json({
        message: "Unauthorized - No token provided",
      });
    }

    // remove Bearer from token
    const actualToken = token.split(" ")[1];

    // verify token
    const decoded = jwt.verify(
      actualToken,
      process.env.JWT_SECRET
    );

    // attach user id to request
    req.user = decoded;

    next();

  } catch (error) {
    console.log("Auth Middleware Error:", error);

    res.status(401).json({
      message: "Unauthorized",
    });
  }
};