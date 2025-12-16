const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

// Static fayllarni frontend papkasidan berish
app.use(express.static('../frontend'));

// API misol: kontakt formadan ma'lumot qabul qilish
app.use(express.json());
app.post('/contact', (req, res) => {
    const { name, email, message } = req.body;
    console.log(`Yangi xabar: ${name}, ${email}, ${message}`);
    res.json({ status: 'success', message: 'Xabar qabul qilindi!' });
});

app.listen(PORT, () => console.log(`Server ${PORT} portida ishlayapti`));
