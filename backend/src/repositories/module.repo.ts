import { injectable } from "inversify";
import { IModule, ModuleId } from "@core/tasks/types.js";
import { modules } from "../db/modules.js";
import { IModuleRepository } from "@repositories/types.js";

@injectable()
export class ModuleRepository implements IModuleRepository {
  async getById(id: ModuleId): Promise<IModule | undefined> {
    return modules.find((m) => m.id === id);
  }

  async getAll(): Promise<IModule[]> {
    return modules;
  }
}
