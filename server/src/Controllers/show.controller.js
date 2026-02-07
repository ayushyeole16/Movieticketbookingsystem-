
const Show = require("../models/Show");
 
exports.addShow = async (req, res) => {
  try {
    const show = await Show.create(req.body);
    res.status(201).json(show);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
 
exports.getShowsByMovie = async (req, res) => {
  try {
    const { movieId } = req.params;
 
    const shows = await Show.find({ movie: movieId })
      .populate("movie", "title")
      .sort({ showDate: 1 });
 
    res.json(shows);
  } catch (error) {
    console.error("Get shows error:", error);
    res.status(500).json({ message: "Failed to fetch shows" });
  }
};
 
exports.getAllShows = async (req, res) => {
  try {
    const shows = await Show.find().populate("movie");
    res.json(shows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
 
exports.deleteShow = async (req, res) => {
  try {
    await Show.findByIdAndDelete(req.params.id);
    res.json({ message: "Show deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateShow = async (req, res) => {
  try {
    const updated = await Show.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!updated) return res.status(404).json({ message: 'Show not found' })
    res.status(200).json(updated)
  } catch (err) {
    console.error('Update show error:', err)
    res.status(500).json({ message: 'Failed to update show' })
  }
}
 
 