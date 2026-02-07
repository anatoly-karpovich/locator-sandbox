import { Schema, model } from "mongoose";

interface TrainingRunDoc {
  _id: string;
  type: string;
  status: string;
  title?: string;
  templateId?: string;
  topics: Array<{
    id: string;
    title: string;
    tasks: Array<{
      id: string;
      title: string;
      result: {
        status: string;
        attempts: number;
        lastAttempt: {
          result: Record<string, unknown>;
          explanation?: string[];
          payload?: string;
          createdAt: string;
        } | null;
      };
    }>;
  }>;
  createdAt: string;
  userId?: string;
}

const trainingTaskResultSchema = new Schema(
  {
    status: { type: String, required: true },
    attempts: { type: Number, required: true },
    lastAttempt: { type: Schema.Types.Mixed, default: null },
  },
  { _id: false }
);

const trainingRunTaskSchema = new Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    result: { type: trainingTaskResultSchema, required: true },
  },
  { _id: false }
);

const trainingRunTopicSchema = new Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    tasks: [{ type: trainingRunTaskSchema }],
  },
  { _id: false }
);

const trainingRunSchema = new Schema<TrainingRunDoc>(
  {
    _id: { type: String },
    type: { type: String, required: true },
    status: { type: String, required: true, index: true },
    title: { type: String },
    templateId: { type: String, index: true },
    topics: [{ type: trainingRunTopicSchema }],
    createdAt: { type: String, required: true },
    userId: { type: String },
  },
  { _id: false }
);

export const TrainingRunModel = model<TrainingRunDoc>("TrainingRun", trainingRunSchema, "trainingRuns");
