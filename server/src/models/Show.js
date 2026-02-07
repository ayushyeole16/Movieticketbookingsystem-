const mongoose = require("mongoose");
 
const showSchema = new mongoose.Schema(
  {
    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie",
      required: true,
    },
    theatre:{
      type:String,
      required:true,
    },
    showDate: {
      type: String, // YYYY-MM-DD
      required: true,
    },
    showTime: {
      type: String, // 10:30 AM
      required: true,
    },
    price:{
      type:Number,
      required:true,
    },
    totalSeats: {
      type: Number,
      default: 50,
    },
    bookedSeats: {
      type: [Number], // [1,2,3]
      default: [],
    },
  },
  { timestamps: true }
);
 
module.exports = mongoose.model("Show", showSchema);
 