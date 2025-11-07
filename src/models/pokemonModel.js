import { Schema } from "mongoose";
import mongoose from "mongoose";

const PokemonSchema = new Schema({
  name: String,
  hp: Number,
  cp: Number,
  picture: String,
  types: [String],
  created: { type: Date, default: Date.now },
});
const Pokemon = mongoose.model("Pokemon", PokemonSchema);
export default Pokemon;