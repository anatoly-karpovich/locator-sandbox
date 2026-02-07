import { Schema, model } from "mongoose";

interface TaskDoc {
  _id: string;
  title: string;
  description: string;
  topicId: string;
  difficulty: string;
  html: string;
  expectations: Record<string, unknown>;
  studyMaterials: Array<{ title: string; url: string }>;
  usageSpec?: Record<string, unknown>;
  heuristics?: string[];
}

const usageSpecSchema = new Schema(
  {
    method: { type: String, required: true },
    argument: {
      type: {
        type: String,
      },
    },
    options: { type: Schema.Types.Mixed },
  },
  { _id: false }
);

const taskSchema = new Schema<TaskDoc>(
  {
    _id: { type: String },
    title: { type: String, required: true },
    description: { type: String, required: true },
    topicId: { type: String, required: true, index: true },
    difficulty: { type: String, required: true, index: true },
    html: { type: String, required: true },
    expectations: { type: Schema.Types.Mixed, required: true },
    studyMaterials: [
      {
        title: { type: String, required: true },
        url: { type: String, required: true },
        _id: false,
      },
    ],
    usageSpec: { type: usageSpecSchema },
    heuristics: [{ type: String }],
  },
  { _id: false }
);

export const TaskModel = model<TaskDoc>("Task", taskSchema, "tasks");
