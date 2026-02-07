const express = require("express");
const router = express.Router();
 
const {
  addShow,
  getShowsByMovie,
  getAllShows,
  deleteShow,
  updateShow,
} = require("../Controllers/show.controller");
 
const { protect, adminOnly } = require("../middleware/auth.middleware");
 
// Admin
router.post("/", protect, adminOnly, addShow);
router.get("/", protect, adminOnly, getAllShows);
router.put('/:id', protect, adminOnly, updateShow);
router.get("/all", protect, adminOnly, getAllShows);
router.delete("/:id", protect, adminOnly, deleteShow);
 
// User + Admin
router.get("/movie/:movieId", getShowsByMovie);
 
module.exports = router;
 