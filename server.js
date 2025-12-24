const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Signal is alive");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Signal running on port ${PORT}`);
});
