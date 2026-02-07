import { injectable } from "inversify";
import { Types } from "mongoose";
import type { ITrainingRun, TrainingRunId } from "@core/training/types.js";
import type { ITrainingRunsRepository } from "@repositories/types.js";
import { TrainingRunModel } from "../../db/models/index.js";

function toRun(doc: any): ITrainingRun {
  const { _id, __v, ...rest } = doc;
  return { id: _id, ...rest };
}

@injectable()
export class MongoTrainingRunsRepository implements ITrainingRunsRepository {
  async create(run: Omit<ITrainingRun, "id">): Promise<ITrainingRun> {
    const id = new Types.ObjectId().toString();
    const doc = await new TrainingRunModel({ _id: id, ...run }).save();
    return toRun(doc.toObject());
  }

  async update(runId: TrainingRunId, run: ITrainingRun): Promise<ITrainingRun | null> {
    const { id, ...rest } = run;
    const doc = await TrainingRunModel.findByIdAndUpdate(runId, rest, { new: true }).lean();
    return doc ? toRun(doc) : null;
  }

  async getById(id: TrainingRunId): Promise<ITrainingRun | null> {
    const doc = await TrainingRunModel.findById(id).lean();
    return doc ? toRun(doc) : null;
  }

  async getAll(): Promise<ITrainingRun[]> {
    const docs = await TrainingRunModel.find().lean();
    return docs.map(toRun);
  }
}
