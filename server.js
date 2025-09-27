const app = require("./app");
const { initDB } = require("./config/db");

const PORT = 3000;

(async () => {
  await initDB(); // Database setup
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
})();
