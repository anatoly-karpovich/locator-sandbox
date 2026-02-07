import { injectable } from "inversify";
import type { ITrainingTemplate } from "@core/training/types.js";
import type { ITrainingTemplateRepository } from "@repositories/types.js";
import { TrainingTemplateModel } from "../../db/models/index.js";

function toTemplate(doc: any): ITrainingTemplate {
  const { _id, __v, ...rest } = doc;
  return { id: _id, ...rest };
}

@injectable()
export class MongoTrainingTemplateRepository implements ITrainingTemplateRepository {
  async getAll(): Promise<ITrainingTemplate[]> {
    const docs = await TrainingTemplateModel.find().lean();
    return docs.map(toTemplate);
  }

  async getById(id: string): Promise<ITrainingTemplate | undefined> {
    const doc = await TrainingTemplateModel.findById(id).lean();
    return doc ? toTemplate(doc) : undefined;
  }
}
