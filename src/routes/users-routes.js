import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { private_Key } from "../auth/private_key.js";

export const userLogin = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.body.username });
    if (!user) {
      const message = `l'utilisateur n'existe pas.`;
      return res.status(401).json({ message });
    }
    const isPasswordValid = await bcrypt.compare(
      req.body.password,
      user.password
    );
    if (!isPasswordValid) {
      const message = `le mot de passe est incorrect.`;
      return res.status(401).json({ message });
    }
    const token = jwt.sign(
      { idUser: user._id, uName: user.username },
      private_Key,
      { expiresIn: "24h" }
    );
    const message = `l'utilisateur est connecté.`;
    return res.json({ msg: message, data: user.username, token });
  } catch (error) {
    const message = `erreur lors de la recherche de l'utilisateur.`;
    return res.status(500).json({ message, data: error });
  }
};
