import { injectable } from "inversify";
import { ITrainingTemplate } from "@core/training/types.js";
import { trainings } from "../db/trainings.js";
import { ITrainingTemplateRepository } from "@repositories/types.js";

@injectable()
export class TrainingTemplateRepository implements ITrainingTemplateRepository {
  private table = trainings;

  async getAll(): Promise<ITrainingTemplate[]> {
    return this.table;
  }

  async getById(id: string): Promise<ITrainingTemplate | undefined> {
    return this.table.find((training) => training.id === id);
  }
}
