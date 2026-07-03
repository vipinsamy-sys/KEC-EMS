const express = require("express");
const dotenv = require("dotenv");

const publicRoutes = require("./routes/public.routes");
const authRoutes = require("./routes/auth.routes");
const facultyRoutes = require("./routes/faculty.routes");
const clubAdminRoutes = require("./routes/clubAdmin.routes");
const coordinatorRoutes = require("./routes/coordinator.routes");
const superAdminRoutes = require("./routes/superAdmin.routes");
const errorHandler = require("./middleware/errorHandler");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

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
app.use("/super-admin", superAdminRoutes);

if (process.env.ENABLE_SWAGGER !== "false") {
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

app.use(errorHandler);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
