
import Crime from '../models/Crime.js';

export const reportCrime = async (req, res) => {
  try {
    const { description, location, crimeType, severity, anonymous } = req.body;

    const crime = await Crime.create({
      description,
      location,
      crimeType, // matches schema
      severity,
      anonymous,
      reporter: req.user._id,
    });

    res.json({ crime });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const myReports = async (req, res) => {
  try {
    const reports = await Crime.find({ reporter: req.user._id });
    res.json({ reports });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
