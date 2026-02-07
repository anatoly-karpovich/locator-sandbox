import { injectable } from "inversify";
import { ISection, SectionId } from "@core/tasks/types.js";
import { sections } from "../db/sections.js";
import { ISectionRepository } from "@repositories/types.js";

@injectable()
export class SectionRepository implements ISectionRepository {
  async getById(id: SectionId): Promise<ISection | undefined> {
    return sections.find((s) => s.id === id);
  }

  async getByModuleId(moduleId: SectionId): Promise<ISection[]> {
    return sections.filter((s) => s.moduleId === moduleId);
  }

  async getAll(): Promise<ISection[]> {
    return sections;
  }
}
