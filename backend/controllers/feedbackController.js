
import Feedback from "../models/Feedback.js";
export const submitFeedback = async (req, res) => {
  try {
    const { name, rating, comment } = req.body;

    if (!name || !rating || !comment) {
      return res.status(400).json({ message: "All fields required" });
    }

    const feedback = new Feedback({ name, rating, comment });
    await feedback.save();

    res.status(201).json({ message: "Feedback submitted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
