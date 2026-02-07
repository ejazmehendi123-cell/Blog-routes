import mongoose from "mongoose";

const AuthorSchema = new mongoose.Schema({
  fname: { type: String, required: true },
  lname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  status: { type: String, default: "active" },
  created: { type: Date, default: Date.now },
});

export default mongoose.model("Author", AuthorSchema);
