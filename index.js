// index.js (main server)
const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Routers
const mathRouter = require('./routes/math');
const usersRouter = require('./routes/users');

app.use('/math', mathRouter);
app.use('/users', usersRouter);

app.listen(port, () => console.log(`Server running on port ${port}`));
