import { Difficulty, Task, TaskId, TopicId, ModuleId, SectionId } from "@core/tasks/types.js";
import { ITaskCatalogResponse, ITrainingTemplate, ITrainingRun, TrainingRunId } from "@core/training/types.js";
import { TrainingCatalogResponseDTO } from "@dto/trainings.dto.js";
import { ITrainingSubmitSolutionRequestDTO, ITrainingsRunSubmitSolutionResponseDTO } from "@dto/trainingRuns.dto.js";
import { PlaygroundSubmitRequestDTO, IPlaygroundSubmitResponseDTO } from "@dto/playground.dto.js";

export interface ITaskService {
  getById(taskId: TaskId): Promise<Task | undefined>;
  getManyByIds(taskIds: TaskId[]): Promise<Task[]>;
  getByDifficulty(difficulty: Difficulty): Promise<Task[]>;
  getByTopic(topicId: TopicId): Promise<Task[]>;
  getAll(): Promise<Task[]>;
}

export type TaskQueryFilter = {
  difficulty?: Difficulty;
  moduleId?: ModuleId;
  sectionId?: SectionId;
  topicId?: TopicId;
  limit?: number;
};

export interface ITaskAggregatedService {
  getCatalog(): Promise<ITaskCatalogResponse>;
  query(filter: TaskQueryFilter): Promise<Task[]>;
  getByModule(moduleId: ModuleId): Promise<Task[]>;
  getBySection(sectionId: SectionId): Promise<Task[]>;
  getByTopic(topicId: TopicId): Promise<Task[]>;
}

export interface ITrainingTemplateService {
  getById(id: string): Promise<ITrainingTemplate>;
  validateTemplatesOnStartup(): Promise<void>;
  getCatalogView(): Promise<TrainingCatalogResponseDTO>;
}

export interface ITrainingsRunService {
  startFixedTraining(templateId: string): Promise<ITrainingRun>;
  handleSolution(
    trainingRunIn: TrainingRunId,
    dto: ITrainingSubmitSolutionRequestDTO
  ): Promise<ITrainingsRunSubmitSolutionResponseDTO>;
  getRunById(trainingRunId: TrainingRunId): Promise<ITrainingRun>;
}

export interface IPlaygroundService {
  submit(dto: PlaygroundSubmitRequestDTO): Promise<IPlaygroundSubmitResponseDTO>;
}
