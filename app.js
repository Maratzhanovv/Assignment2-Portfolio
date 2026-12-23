const express = require("express");
const profileRoutes = require("./routes/profileRoutes");
const logger = require("./middleware/logger");

const app = express();

app.use(logger);
app.use(express.json());

app.use("/api/profiles", profileRoutes);

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
    if (err.status === 400) {
        return res.status(400).json({
            error: "Invalid JSON"
        });
    }

    console.log(err.message);

    res.status(500).json({
        error: "Internal Server Error"
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
