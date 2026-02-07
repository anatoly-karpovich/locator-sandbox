import { injectable } from "inversify";
import type { ISection, SectionId } from "@core/tasks/types.js";
import type { ISectionRepository } from "@repositories/types.js";
import { SectionModel } from "../../db/models/index.js";

function toSection(doc: { _id: string; title: string; moduleId: string }): ISection {
  return { id: doc._id, title: doc.title, moduleId: doc.moduleId };
}

@injectable()
export class MongoSectionRepository implements ISectionRepository {
  async getById(id: SectionId): Promise<ISection | undefined> {
    const doc = await SectionModel.findById(id).lean();
    return doc ? toSection(doc) : undefined;
  }

  async getByModuleId(moduleId: SectionId): Promise<ISection[]> {
    const docs = await SectionModel.find({ moduleId }).lean();
    return docs.map(toSection);
  }

  async getAll(): Promise<ISection[]> {
    const docs = await SectionModel.find().lean();
    return docs.map(toSection);
  }
}
