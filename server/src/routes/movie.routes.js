const express = require("express");
const router = express.Router();
const {
  addMovie,
  getAllMovies,
  updateMovie,
  deleteMovie,
 
} = require("../Controllers/movie.controller");
const { protect, adminOnly } = require("../middleware/auth.middleware");
 
router.post("/", protect, adminOnly, addMovie);
router.post("/", addMovie); 
router.put("/:id",protect,adminOnly,updateMovie);     // Admin
   // User & Admin

router.delete("/:id",deleteMovie);
router.get("/", getAllMovies);
 
module.exports = router;

