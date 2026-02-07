import { injectable } from "inversify";
import { Task, TaskId, TopicId, Difficulty } from "@core/tasks/types.js";
import { tasks } from "../db/tasks.js";
import { ITaskRepository } from "@repositories/types.js";

@injectable()
export class TaskRepository implements ITaskRepository {
  private table = tasks;

  async getAll(): Promise<Task[]> {
    return this.table;
  }

  async getByTopic(topicId: TopicId): Promise<Task[]> {
    return this.table.filter((task) => task.topicId === topicId);
  }

  async getById(id: TaskId): Promise<Task | undefined> {
    return this.table.find((task) => task.id === id);
  }

  async getByDifficulty(difficulty: Difficulty): Promise<Task[]> {
    return this.table.filter((task) => task.difficulty === difficulty);
  }
}
