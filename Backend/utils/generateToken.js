import jwt from 'jsonwebtoken';

// Creates a signed JWT that stores the user id. It is sent to the browser after login.
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
};

export default generateToken;
