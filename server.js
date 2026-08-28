require("dotenv").config({quiet: true});

const express = require("express");
const connectDb = require("./config/database");
const Cors = require('cors')
const Listen = require("./config/listen")
const IndexRouter = require("./router");
const {default: mongoose} = require("mongoose")

const Session = require('express-session')
const MongoDBSession = require('connect-mongodb-session')(Session)


const app = express();

// Frontend and backend connection

// Only single domain 
// app.use(Cors("http://localhost:3000"))     


// Multiple domain add

app.use(Cors(["http://localhost:3000","http://localhost:3001"]))


app.use(express.json());


const store = new MongoDBSession({
    uri : process.env.MONGO_URI,
    collection : 'session'
})


app.use(Session({
    secret : process.env.Session_Key,
    resave : false,
    saveUninitialized : false,
    store : store
}))



connectDb(mongoose);
app.use(IndexRouter); 

Listen(app);