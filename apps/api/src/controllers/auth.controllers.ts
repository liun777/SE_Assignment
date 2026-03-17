import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { PlatformUser } from "@enterprise-commerce/core/platform/types"
import { createUser } from "../models/User"

export const registerUser = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  // check that email and password actually contain something
  if (!email || !password) {
    res.status(400).json({message: "Missing email or password!"});
    return;
  }
  // create the user object
  const newUser: PlatformUser = {
    id: null,
    email,
    password
  };

  try {
    // call the createUser method to save the new user to the DB
    const createdUser = await createUser(newUser);
    // create a token for that user
    const token = jwt.sign({ userId: createdUser.id}, 'yourSecretKey');
    // return the token to the frontend 
    res.status(201).json({ token: token});

  } catch {
    // if the user could not be saved inform the frontend
    res.status(500).json({message: "User could not be created!"});
    return;
  }

};