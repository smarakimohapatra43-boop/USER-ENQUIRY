require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const enquiryRoutes = require("./app/routes/web/enquiryroutes");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/enquiry', enquiryRoutes);

// DB connection
mongoose.connect(process.env.DBURL)
.then(() => {
    console.log("MongoDB Connected");
    app.listen(process.env.PORT, () => {
        console.log("Server running on port " + process.env.PORT);
    });
})
.catch(err => console.log(err));