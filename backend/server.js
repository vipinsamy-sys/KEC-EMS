const express = require("express");
const dotenv = require("dotenv");

const publicRoutes = require("./routes/public.routes");
const authRoutes = require("./routes/auth.routes");
const facultyRoutes = require("./routes/faculty.routes");
const clubAdminRoutes = require("./routes/clubAdmin.routes");
const coordinatorRoutes = require("./routes/coordinator.routes");
const errorHandler = require("./middleware/errorHandler");

dotenv.config();

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("KEC EMS API running");
});

app.use("/auth", authRoutes);
app.use("/", publicRoutes);
app.use("/faculty", facultyRoutes);
app.use("/club-admin", clubAdminRoutes);
app.use("/coordinator", coordinatorRoutes);

app.use(errorHandler);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
