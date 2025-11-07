import Pokemon from "../models/pokemonModel.js";

export const createPokemon = async (req, res) => {
  try {
    const pokemon = await Pokemon.create(req.body);
    res.json({ message: pokemon });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const findAllPokemons = async (req, res) => {
  try {
    const pokemons = await Pokemon.find();
    console.log("les pokemons", pokemons);
    res.json({ message: pokemons });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const findPokemonByPk = async (req, res) => {
  try {
    const pokemon = await Pokemon.findOne({ _id: req.params.id });
    res.json({ message: pokemon });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updatePokemon = async (req, res) => {
  try{
    const id = req.params.id;
    const pokemon = await Pokemon.findOneAndUpdate({ _id: id });
    res.json({ "pokemon maj" : pokemon });
  }catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deletePokemon = async (req, res) => {
  try{
    const id = req.params.id;
    const pokemon = await Pokemon.findOneAndDelete({ _id: id });
    res.json({ "pokemon supprime" : pokemon });
  }catch (error) {
    res.status(500).json({ error: error.message });
  }
}
