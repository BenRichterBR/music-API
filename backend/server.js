//import dependencies
const bodyParser = require('body-parser');
const express = require('express');
const cors = require('cors');
const server = express();
const { findData } = require('./data.controller.js');
const { jwtCreator } = require('./jwtCreator.js');
const { jwtMiddleware } = require('./jwtMiddleware.js');

//declare parser usage
server.use(bodyParser.json());
server.use(cors());
server.use(express.urlencoded({ extended: true }));

//declare routes
server.get('/', jwtCreator)
server.get('/api/search/', jwtMiddleware, findData);

//declare port number and start server
const PORT = 8000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});