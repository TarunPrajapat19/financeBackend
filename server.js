const  express = require("express");
const  mongoose = require("mongoose");
const  dotenv = require("dotenv");
const  cors = require("cors");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("API Running");
});


const  authRoutes = require("./routes/authRoutes.js");
const  userRoutes = require ("./routes/userRoutes.js");
const  recordRoutes  = require( "./routes/recordRoutes.js");

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/records", recordRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));