// import Crime from '../models/Crime.js';
// import User from '../models/User.js';
// import nodemailer from 'nodemailer';

// const transporter = nodemailer.createTransport({
//   // For production set real provider. This is a placeholder: use ethereal or your SMTP.
//   host: "smtp.ethereal.email",
//   port: 587,
//   auth: {
//     user: process.env.EMAIL_USER || "",
//     pass: process.env.EMAIL_PASS || ""
//   }
// });

// export const getAllCrimes = async (req,res)=>{
//   try{
//     const crimes = await Crime.find().populate('reporter','name email');
//     res.json({crimes});
//   }catch(err){ res.status(500).json({message:err.message}); }
// };

// export const verifyCrime = async (req,res)=>{
//   try{
//     const id = req.params.id;
//     const crime = await Crime.findByIdAndUpdate(id, {verified:true},{new:true}).populate('reporter','name email');
//     if(!crime) return res.status(404).json({message:'Not found'});
//     // send email notification to reporter (best-effort)
//     if(crime.reporter?.email){
//       const info = await transporter.sendMail({
//         from: '"Crime Portal" <no-reply@crimeportal.local>',
//         to: crime.reporter.email,
//         subject: 'Your report has been verified',
//         text: `Hello ${crime.reporter.name},\n\nYour report titled "${crime.title}" has been verified by the admin. Thank you for reporting.`
//       }).catch(e=>console.log('email err',e));
//     }
//     res.json({crime});
//   }catch(err){ res.status(500).json({message:err.message}); }
// };
import User from "../models/User.js";
import Crime from "../models/Crime.js";
import Missing from "../models/Missing.js";
import Feedback from "../models/Feedback.js";

export const getUsers = async (req, res) => {
  res.json(await User.find().select("-password"));
};

export const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
};

export const getCrimes = async (req, res) => {
  res.json(await Crime.find());
};

export const verifyCrime = async (req, res) => {
  await Crime.findByIdAndUpdate(req.params.id, { verified: true });
  res.json({ message: "Crime verified" });
};

export const getMissing = async (req, res) => {
  res.json(await Missing.find());
};

export const markFound = async (req, res) => {
  await Missing.findByIdAndUpdate(req.params.id, { status: "Found" });
  res.json({ message: "Marked as Found" });
};

export const getFeedbacks = async (req, res) => {
  res.json(await Feedback.find());
};
