const modules = require("./seed-data/modules.json");
const sections = require("./seed-data/sections.json");
const topics = require("./seed-data/topics.json");
const tasks = require("./seed-data/tasks.json");
const trainings = require("./seed-data/trainings.json");

module.exports = {
  async up(db) {
    if (modules.length > 0) {
      await db
        .collection("modules")
        .insertMany(modules.map((m) => ({ _id: m.id, ...m })));
    }
    if (sections.length > 0) {
      await db
        .collection("sections")
        .insertMany(sections.map((s) => ({ _id: s.id, ...s })));
    }
    if (topics.length > 0) {
      await db
        .collection("topics")
        .insertMany(topics.map((t) => ({ _id: t.id, ...t })));
    }
    if (tasks.length > 0) {
      await db
        .collection("tasks")
        .insertMany(tasks.map((t) => ({ _id: t.id, ...t })));
    }
    if (trainings.length > 0) {
      await db
        .collection("trainingTemplates")
        .insertMany(trainings.map((t) => ({ _id: t.id, ...t })));
    }
  },

  async down(db) {
    await db.collection("modules").deleteMany({});
    await db.collection("sections").deleteMany({});
    await db.collection("topics").deleteMany({});
    await db.collection("tasks").deleteMany({});
    await db.collection("trainingTemplates").deleteMany({});
  },
};
