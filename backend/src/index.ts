import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import config from "./config/index.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", routes);

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
  console.log(`Contract address: ${config.contractAddress || "MOCK_CONTRACT (Demo Mode)"}`);
  console.log("⚠️  Running in MOCK MODE - No actual blockchain connection");
});

export default app;
