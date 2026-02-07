import { injectable } from "inversify";
import type { Difficulty, Task, TaskId, TopicId } from "@core/tasks/types.js";
import type { ITaskRepository } from "@repositories/types.js";
import { TaskModel } from "../../db/models/index.js";

function toTask(doc: any): Task {
  const { _id, __v, ...rest } = doc;
  return { id: _id, ...rest };
}

@injectable()
export class MongoTaskRepository implements ITaskRepository {
  async getAll(): Promise<Task[]> {
    const docs = await TaskModel.find().lean();
    return docs.map(toTask);
  }

  async getByTopic(topicId: TopicId): Promise<Task[]> {
    const docs = await TaskModel.find({ topicId }).lean();
    return docs.map(toTask);
  }

  async getById(id: TaskId): Promise<Task | undefined> {
    const doc = await TaskModel.findById(id).lean();
    return doc ? toTask(doc) : undefined;
  }

  async getByDifficulty(difficulty: Difficulty): Promise<Task[]> {
    const docs = await TaskModel.find({ difficulty }).lean();
    return docs.map(toTask);
  }
}
