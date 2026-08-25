require("dotenv").config({quiet: true});

const express = require("express");
const connectDb = require("./config/database");
const Listen = require("./config/listen")
const IndexRouter = require("./router");
const {default: mongoose} = require("mongoose")

const app = express();
app.use(express.json());



connectDb(mongoose);
app.use(IndexRouter);

Listen(app);