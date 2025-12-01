import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Auth from "../models/auth.js";

const JWT_SECRET = process.env.JWT_SECRET ;

export const signup = async (req, res) => {
  console.log("Request headers:", req.headers);
  console.log("Request body:", req.body);

  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: "Name, email, and password are required" });
  }
  try {
    const existingUser = await Auth.getUserByEmail(email);
    if (existingUser)
      return res.status(400).json({ message: "Email already Registered!" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await Auth.createUser(name, email, hashedPassword);
    res.status(201).json(user);
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Server error" });
  }
  const token = jwt.sign({ id: newUser.id, email: newUser.email }, SECRET_KEY);
  res.status(201).json({ token, user: newUser });
};

export const login = async (req, res) => {
    console.log("Request body:", req.body);
    if (!req.body) {
      return res.status(400).json({ message: "Request body is missing" });
    }
  const { email, password } = req.body;
  if (!email, !password) {
   return res.status(400).json({message:'email & password required'});
  }
  const user = await Auth.getUserByEmail(email);
  if (!user) return res.status(404).json({ message: "No User found" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ message: "Invalid Password" });

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET);
  res.json({ token });
};
