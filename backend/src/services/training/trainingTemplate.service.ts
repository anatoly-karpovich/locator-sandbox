import { inject, injectable } from "inversify";
import { ITrainingTemplate } from "@core/training/types.js";
import { ITaskService } from "@services/types.js";
import { ISectionRepository, ITrainingTemplateRepository } from "@repositories/index.js";
import { TrainingCatalogResponseDTO } from "@dto/trainings.dto.js";
import { TYPES } from "../../container/types.js";
import { ITrainingTemplateService } from "@services/types.js";

@injectable()
export class TrainingTemplateService implements ITrainingTemplateService {
  constructor(
    @inject(TYPES.TaskService) private taskService: ITaskService,
    @inject(TYPES.TrainingTemplateRepository) private trainingTemplatesRepository: ITrainingTemplateRepository,
    @inject(TYPES.SectionRepository) private sectionsRepository: ISectionRepository
  ) {}

  async getById(id: string): Promise<ITrainingTemplate> {
    const template = await this.trainingTemplatesRepository.getById(id);
    if (!template) {
      throw new Error(`TrainingTemplate ${id} not found`);
    }
    return template;
  }

  async validateTemplatesOnStartup() {
    const templates = await this.trainingTemplatesRepository.getAll();

    for (const template of templates) {
      for (const taskId of template.taskIds) {
        await this.taskService.getById(taskId);
      }
    }
  }

  async getCatalogView(): Promise<TrainingCatalogResponseDTO> {
    const sections = await this.sectionsRepository.getAll();
    const templates = await this.trainingTemplatesRepository.getAll();

    return {
      catalog: sections.map((section) => {
        const sectionTemplates = templates.filter((t) => t.sectionId === section.id);

        return {
          id: section.id,
          title: section.title,
          trainings: sectionTemplates.map((t) => ({
            id: t.id,
            title: t.title,
            description: t.description,
            difficulty: t.difficulty,
            taskCount: t.taskIds.length,
          })),
        };
      }),
    };
  }
}
