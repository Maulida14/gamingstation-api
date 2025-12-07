import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header) return res.status(401).json({ message: "Token tidak ada" });

  const token = header.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(403).json({ message: "Token tidak valid" });
  }
};

export const isAdmin = (req, res, next) => {
  if (req.user.role !== 'Admin') {
    return res.status(403).json({ message: "Akses admin saja" });
  }
  next();
};

export const isUser = (req, res, next) => {
  if (req.user.role !== 'User') {
    return res.status(403).json({ message: "Akses user saja" });
  }
  next();
};
