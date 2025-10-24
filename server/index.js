const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const db = require("./config/db");

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

// Middleware use cors and express.json()
app.use(cors());
app.use(express.json());

// Routes Direclty call controller file
const router = require("./controller/cntroller");
app.use("/api", router);

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
