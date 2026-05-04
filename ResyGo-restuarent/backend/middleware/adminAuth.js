import jwt from 'jsonwebtoken';

const adminAuth = async (req, res, next) => {
  try {
      const token = req.headers.authorization?.split(' ')[1] || req.headers.token;

    if (!token) {
      return res.status(401).json({ success: false, message: "Unauthorized user: Token missing" });
    }

    const token_decode = jwt.verify(token, process.env.JWT_SECRET);

    // Example: you store admin info in token payload like { email: "admin@gmail.com", role: "admin" }
    if (token_decode.email !== process.env.ADMIN_EMAIL) {
      return res.status(403).json({ success: false, message: "User is not authorized" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

export default adminAuth;
