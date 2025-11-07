import express from "express";
import path from "path";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import { findAllPokemons, findPokemonByPk, createPokemon, updatePokemon, deletePokemon } from "./src/routes/pokemons-routes.js";
import { createFirstUser } from "./src/db/create-first-user.js";
import { userLogin } from "./src/routes/users-routes.js";
import authMdlr from "./src/middlewares/auth.js";

mongoose.connect("mongodb://localhost/pokemon");

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.post("/api/login",userLogin);

app.use(authMdlr);

app.get("/api/pokemons",findAllPokemons);
app.get("/api/pokemons/:id",findPokemonByPk);
app.post("/api/pokemons",createPokemon);
app.put("/api/pokemons/:id",updatePokemon);
app.delete("/api/pokemons/:id",deletePokemon);

app.use((req,res)=>res.json({message:"notfound"}));

app.listen(8000,()=>console.log("server at port 8000"));