module.exports = {
  async up(db) {
    await db.collection("sections").createIndex({ moduleId: 1 });
    await db.collection("topics").createIndex({ sectionId: 1 });
    await db.collection("tasks").createIndex({ topicId: 1 });
    await db.collection("tasks").createIndex({ difficulty: 1 });
    await db.collection("trainingTemplates").createIndex({ moduleId: 1 });
    await db.collection("trainingTemplates").createIndex({ sectionId: 1 });
    await db.collection("trainingRuns").createIndex({ templateId: 1 });
    await db.collection("trainingRuns").createIndex({ status: 1 });
  },

  async down(db) {
    await db.collection("sections").dropIndex({ moduleId: 1 });
    await db.collection("topics").dropIndex({ sectionId: 1 });
    await db.collection("tasks").dropIndex({ topicId: 1 });
    await db.collection("tasks").dropIndex({ difficulty: 1 });
    await db.collection("trainingTemplates").dropIndex({ moduleId: 1 });
    await db.collection("trainingTemplates").dropIndex({ sectionId: 1 });
    await db.collection("trainingRuns").dropIndex({ templateId: 1 });
    await db.collection("trainingRuns").dropIndex({ status: 1 });
  },
};
