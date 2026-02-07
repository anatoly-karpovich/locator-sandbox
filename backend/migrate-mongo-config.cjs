require("dotenv/config");

if (!process.env.MONGO_URI) {
  throw new Error("MONGO_URI is not set. Define it in your .env file.");
}

module.exports = {
  mongodb: {
    url: process.env.MONGO_URI,
    options: {},
  },
  migrationsDir: "migrations",
  changelogCollectionName: "changelog",
  migrationFileExtension: ".js",
  useFileHash: false,
  moduleSystem: "commonjs",
};
