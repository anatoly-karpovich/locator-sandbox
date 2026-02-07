import { inject, injectable } from "inversify";
import { ModuleId, Task, SectionId, TopicId } from "@core/tasks/types.js";
import { ITaskCatalogResponse } from "@core/training/types.js";
import { ITopicRepository, ISectionRepository, IModuleRepository, ITaskRepository } from "@repositories/index.js";
import { ITaskService } from "@services/types.js";
import { TYPES } from "../../container/types.js";
import { ITaskAggregatedService, TaskQueryFilter } from "@services/types.js";

@injectable()
export class TaskAggregatedService implements ITaskAggregatedService {
  constructor(
    @inject(TYPES.TaskService) private taskService: ITaskService,
    @inject(TYPES.SectionRepository) private sectionRepository: ISectionRepository,
    @inject(TYPES.ModuleRepository) private moduleRepository: IModuleRepository,
    @inject(TYPES.TaskRepository) private tasksRepository: ITaskRepository,
    @inject(TYPES.TopicRepository) private topicsRepository: ITopicRepository
  ) {}

  async getCatalog(): Promise<ITaskCatalogResponse> {
    const modules = await this.moduleRepository.getAll();

    const modulesData = await Promise.all(
      modules.map(async (module) => {
        const sections = await this.sectionRepository.getByModuleId(module.id);

        const sectionsData = await Promise.all(
          sections.map(async (section) => {
            const topics = await this.topicsRepository.getBySectionId(section.id);

            const topicsData = await Promise.all(
              topics.map(async (topic) => {
                const tasks = await this.tasksRepository.getByTopic(topic.id);

                return {
                  id: topic.id,
                  title: topic.title,
                  taskCount: tasks.length,
                  difficulties: Array.from(new Set(tasks.map((t) => t.difficulty))),
                  hasUsageSpec: tasks.some((t) => Boolean(t.usageSpec)),
                };
              })
            );

            return {
              id: section.id,
              title: section.title,
              topics: topicsData,
            };
          })
        );

        return {
          id: module.id,
          title: module.title,
          sections: sectionsData,
        };
      })
    );

    return { modules: modulesData };
  }

  async query(filter: TaskQueryFilter): Promise<Task[]> {
    let tasks = await this.tasksRepository.getAll();

    if (filter.difficulty) {
      tasks = tasks.filter((t) => t.difficulty === filter.difficulty);
    }

    if (filter.topicId) {
      tasks = tasks.filter((t) => t.topicId === filter.topicId);
    }

    if (filter.sectionId) {
      const topics = await this.topicsRepository.getBySectionId(filter.sectionId);
      const topicIds = topics.map((t) => t.id);
      tasks = tasks.filter((t) => topicIds.includes(t.topicId));
    }

    if (filter.moduleId) {
      const sections = await this.sectionRepository.getByModuleId(filter.moduleId);
      const sectionIds = sections.map((s) => s.id);
      const topics = await this.topicsRepository.getBySectionId(sectionIds);
      const topicIds = topics.map((t) => t.id);
      tasks = tasks.filter((t) => topicIds.includes(t.topicId));
    }

    if (filter.limit) {
      tasks = tasks.slice(0, filter.limit);
    }

    return tasks;
  }

  async getByModule(moduleId: ModuleId): Promise<Task[]> {
    const sections = await this.sectionRepository.getByModuleId(moduleId);
    const sectionIds = sections.map((s) => s.id);
    const topics = await this.topicsRepository.getBySectionId(sectionIds);
    const topicIds = topics.map((t) => t.id);
    const allTasks = await this.taskService.getAll();
    return allTasks.filter((task) => topicIds.includes(task.topicId));
  }

  async getBySection(sectionId: SectionId): Promise<Task[]> {
    const topics = await this.topicsRepository.getBySectionId(sectionId);
    const topicIds = topics.map((t) => t.id);
    const allTasks = await this.taskService.getAll();
    return allTasks.filter((task) => topicIds.includes(task.topicId));
  }

  async getByTopic(topicId: TopicId): Promise<Task[]> {
    return this.taskService.getByTopic(topicId);
  }
}
