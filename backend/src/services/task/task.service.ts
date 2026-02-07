import { inject, injectable } from "inversify";
import { Difficulty, Task, TaskId, TopicId } from "@core/tasks/types.js";
import { ITaskRepository } from "@repositories/index.js";
import { TYPES } from "../../container/types.js";
import { ITaskService } from "@services/types.js";

@injectable()
export class TaskService implements ITaskService {
  constructor(@inject(TYPES.TaskRepository) private taskRepository: ITaskRepository) {}

  async getById(taskId: TaskId): Promise<Task | undefined> {
    return this.taskRepository.getById(taskId);
  }

  async getManyByIds(taskIds: TaskId[]): Promise<Task[]> {
    const results = await Promise.all(taskIds.map((id) => this.getById(id)));
    return results.filter(Boolean) as Task[];
  }

  async getByDifficulty(difficulty: Difficulty): Promise<Task[]> {
    return this.taskRepository.getByDifficulty(difficulty);
  }

  async getByTopic(topicId: TopicId): Promise<Task[]> {
    return this.taskRepository.getByTopic(topicId);
  }

  async getAll(): Promise<Task[]> {
    return this.taskRepository.getAll();
  }
}
