const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let requests = []; // временное хранилище

app.post("/api/request", (req, res) => {
    const { name, phone, car, message } = req.body;

    const item = {
        id: Date.now(),
        name,
        phone,
        car,
        message,
        date: new Date().toISOString()
    };

    requests.push(item);

    res.json({ success: true, item });
});

app.get("/api/requests", (req, res) => {
    res.json(requests);
});

app.listen(3000, () => console.log("Backend работает на порту 3000"));
