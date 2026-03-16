const express = require("express");
const config = require("./config");
const routes = require("./routes");

const app = express();

app.use(express.json());
app.use("/api", routes);

app.listen(config.port, () => {
  console.log(`Expenses Tracker running on port ${config.port} [${config.nodeEnv}]`);
});
