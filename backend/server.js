const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

const port = 3000;


const DEADLINE_DATE = new Date(new Date().getTime() + 40 * 24 * 60 * 60 * 1000);

app.get('/api/deadline', (req, res) => {
    const now = new Date();
    const secondsLeft = Math.max(
        0,
        Math.floor((DEADLINE_DATE.getTime() - now.getTime()) / 1000)
    );
    res.json({ secondsLeft });
});

app.listen(port, () => {
    console.log(`API running on http://localhost:${port}`);
})