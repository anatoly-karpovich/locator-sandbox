import { injectable } from "inversify";
import { ITopic, TopicId, SectionId } from "@core/tasks/types.js";
import { topics } from "../db/topics.js";
import { ITopicRepository } from "@repositories/types.js";

@injectable()
export class TopicRepository implements ITopicRepository {
  async getById(id: TopicId): Promise<ITopic | undefined> {
    return topics.find((t) => t.id === id);
  }

  async getBySectionId(sectionId: SectionId | SectionId[]): Promise<ITopic[]> {
    if (Array.isArray(sectionId)) return topics.filter((t) => sectionId.includes(t.sectionId));
    else return topics.filter((t) => t.sectionId === sectionId);
  }

  async getAll(): Promise<ITopic[]> {
    return topics;
  }
}
