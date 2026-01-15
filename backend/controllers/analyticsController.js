import User from "../models/User.js";
import Crime from "../models/Crime.js";
import Missing from "../models/Missing.js";
import Feedback from "../models/Feedback.js";

export const analytics = async (req, res) => {
  res.json({
    users: await User.countDocuments(),
    crimes: await Crime.countDocuments(),
    missing: await Missing.countDocuments(),
    avgRating:
      (await Feedback.aggregate([{ $group: { _id: null, avg: { $avg: "$rating" } } }]))[0]?.avg || 0
  });
};
