import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  const token = req.headers.authorization;

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    next(); //if successfully verified it'll execute the next func.
  } catch (error) {
    res.json({ success: false, message: "Invalid token" });
  }
};

// next means it will execute the next func. which 'll be our controller func.
// now we've to add this auth middleware in our route to protect our route
// in blogRoutes.js we'll add this auth middleware

export default auth
