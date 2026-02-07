import { injectable } from "inversify";
import type { IModule, ModuleId } from "@core/tasks/types.js";
import type { IModuleRepository } from "@repositories/types.js";
import { ModuleModel } from "../../db/models/index.js";

@injectable()
export class MongoModuleRepository implements IModuleRepository {
  async getById(id: ModuleId): Promise<IModule | undefined> {
    const doc = await ModuleModel.findById(id).lean();
    return doc ? { id: doc._id, title: doc.title } : undefined;
  }

  async getAll(): Promise<IModule[]> {
    const docs = await ModuleModel.find().lean();
    return docs.map((d) => ({ id: d._id, title: d.title }));
  }
}
