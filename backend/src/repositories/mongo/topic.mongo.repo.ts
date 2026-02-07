import { injectable } from "inversify";
import type { ITopic, TopicId, SectionId } from "@core/tasks/types.js";
import type { ITopicRepository } from "@repositories/types.js";
import { TopicModel } from "../../db/models/index.js";

function toTopic(doc: { _id: string; title: string; sectionId: string }): ITopic {
  return { id: doc._id, title: doc.title, sectionId: doc.sectionId };
}

@injectable()
export class MongoTopicRepository implements ITopicRepository {
  async getById(id: TopicId): Promise<ITopic | undefined> {
    const doc = await TopicModel.findById(id).lean();
    return doc ? toTopic(doc) : undefined;
  }

  async getBySectionId(sectionId: SectionId | SectionId[]): Promise<ITopic[]> {
    const filter = Array.isArray(sectionId) ? { sectionId: { $in: sectionId } } : { sectionId };
    const docs = await TopicModel.find(filter).lean();
    return docs.map(toTopic);
  }

  async getAll(): Promise<ITopic[]> {
    const docs = await TopicModel.find().lean();
    return docs.map(toTopic);
  }
}
