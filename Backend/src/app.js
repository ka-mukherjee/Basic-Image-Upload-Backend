// server.js (Initial Basic Setup)
const express = require('express');
const app = express(); // Creates a server instance

// Programming the server to respond to a GET request at the root route '/'
app.get('/', (req, res) => {
    res.send("Hello World");
});

// Starting the server on port 3000
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});