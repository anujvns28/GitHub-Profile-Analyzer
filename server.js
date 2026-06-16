require("dotenv").config();
const cors = require("cors");

const app = require("./src/app");

const PORT = process.env.PORT || 5000;
app.use(cors());

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});