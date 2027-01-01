
const express = require('express');
const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Auth Service is running');
});

app.use('/', authRoutes);

app.listen(3001, () => {
    console.log('Auth Service running on port 3001');
});
