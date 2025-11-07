import { Schema } from "mongoose";
import mongoose from "mongoose";

const UserSchema = new Schema({
  username: String,
  password: String,
  created: { type: Date, default: new Date() },
});
const User = mongoose.model("User", UserSchema);
export default User;