const express = require('express');
const app = express();
const path = require('path');

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Home Route
app.get('/', (req, res) => {
    res.render('home');
});

// GET Method
app.get('/saveform', (req, res) => {
    res.render('saveform', { product: req.query });
});

// POST Method
app.post('/saveform', (req, res) => {
    res.render('saveform', { product: req.body });
});

const PORT = 3000;
const HOST = "127.0.0.1";

app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
});