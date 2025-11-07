import bcrypt from "bcrypt";
import User from "../models/user.js";

export const createFirstUser = async () => {
  const hash = await bcrypt.hash("pikachu", 10);
  try {
    const user = await User.create({
      username: "pikachu",
      password: hash,
    });
    console.log("creation effectuée", user);
  } catch (error) {
    console.log("erreur lors de la connexion", error);
  }
};
