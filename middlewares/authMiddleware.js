// middlewares/authMiddleware.js
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  // Obtener token desde el header
  const token = req.header('Authorization');

  // Si no hay token
  if (!token) {
    return res.status(401).json({ message: 'Acceso denegado. Falta el token.' });
  }

  try {
    // Verificar token
    const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
    req.user = decoded; // Guardamos los datos del usuario en la request
    next(); // Pasar al siguiente middleware o controlador
  } catch (error) {
    res.status(400).json({ message: 'Token no válido' });
  }
};
