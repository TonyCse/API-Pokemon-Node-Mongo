import jwt from "jsonwebtoken";
import { private_Key } from "../auth/private_key.js";

export default function authMdlr(req, res, next) {
  const token = req.headers.authorization;
  if (!token) {
    const message = "vous devez fournir un token d'authentification";
    return res.status(401).json({ message });
  }

  jwt.verify(token, private_Key, (err, decodedToken) => {
    if (err) {
      const message = "L'utilisateur n'est pas autorise.";
      return res.status(401).json({ message, data: err });
    }
    const userId = decodedToken.userId;
    if (req.body.userId && req.body.userId !== userId) {
      const message = "L'identifiant de l'utilisateur est invalide.";
      return res.status(401).json({ message });
    }
    req.userId = userId;
    next();
  });
}
