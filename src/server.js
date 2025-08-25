const app = require("./app.js");
const dotenv = require("dotenv");
dotenv.config();

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`server running on port: ${PORT}`);
});
