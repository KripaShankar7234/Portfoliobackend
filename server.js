const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// connect to MongoDB
connectDB();

// routes
const WhatsappRoutes = require("./routes/whatsappRoutes");
app.use("/whatsapp", WhatsappRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
