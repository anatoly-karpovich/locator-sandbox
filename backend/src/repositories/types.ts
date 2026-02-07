import { Difficulty, IModule, ISection, ITopic, Task, TaskId, TopicId, ModuleId, SectionId } from "@core/tasks/types.js";
import { ITrainingRun, ITrainingTemplate, TrainingRunId } from "@core/training/types.js";

export interface ITaskRepository {
  getAll(): Promise<Task[]>;
  getByTopic(topicId: TopicId): Promise<Task[]>;
  getById(id: TaskId): Promise<Task | undefined>;
  getByDifficulty(difficulty: Difficulty): Promise<Task[]>;
}

export interface IModuleRepository {
  getById(id: ModuleId): Promise<IModule | undefined>;
  getAll(): Promise<IModule[]>;
}

export interface ISectionRepository {
  getById(id: SectionId): Promise<ISection | undefined>;
  getByModuleId(moduleId: SectionId): Promise<ISection[]>;
  getAll(): Promise<ISection[]>;
}

export interface ITopicRepository {
  getById(id: TopicId): Promise<ITopic | undefined>;
  getBySectionId(sectionId: SectionId | SectionId[]): Promise<ITopic[]>;
  getAll(): Promise<ITopic[]>;
}

export interface ITrainingTemplateRepository {
  getAll(): Promise<ITrainingTemplate[]>;
  getById(id: string): Promise<ITrainingTemplate | undefined>;
}

export interface ITrainingRunsRepository {
  create(run: Omit<ITrainingRun, "id">): Promise<ITrainingRun>;
  update(runId: TrainingRunId, run: ITrainingRun): Promise<ITrainingRun | null>;
  getById(id: TrainingRunId): Promise<ITrainingRun | null>;
  getAll(): Promise<ITrainingRun[]>;
}
