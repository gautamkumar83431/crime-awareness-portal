import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const generateToken = (id)=> jwt.sign({id}, process.env.JWT_SECRET || 'secret', {expiresIn:'7d'});

export const register = async (req,res)=>{
  const {name,email,password,role} = req.body;
  try{
    const exists = await User.findOne({email});
    if(exists) return res.status(400).json({message:'User already exists'});
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    const user = await User.create({name,email,password:hashed, role: role || 'user'});
    res.json({token: generateToken(user._id), user: {name:user.name,email:user.email,role:user.role}});
  }catch(err){
    res.status(500).json({message:err.message});
  }
};

export const login = async (req,res)=>{
  const {email,password} = req.body;
  try{
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({message:'Invalid credentials'});
    const match = await bcrypt.compare(password, user.password);
    if(!match) return res.status(400).json({message:'Invalid credentials'});
    res.json({token: generateToken(user._id), user: {name:user.name,email:user.email,role:user.role}});
  }catch(err){
    res.status(500).json({message:err.message});
  }
};

export const getMe = async (req,res)=>{
  res.json({user: req.user});
};
