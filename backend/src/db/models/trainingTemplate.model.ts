import { Schema, model } from "mongoose";

interface TrainingTemplateDoc {
  _id: string;
  title: string;
  description?: string;
  moduleId: string;
  sectionId: string;
  taskIds: string[];
  difficulty: string;
  createdAt: string;
  updatedAt: string;
}

const trainingTemplateSchema = new Schema<TrainingTemplateDoc>(
  {
    _id: { type: String },
    title: { type: String, required: true },
    description: { type: String },
    moduleId: { type: String, required: true, index: true },
    sectionId: { type: String, required: true, index: true },
    taskIds: [{ type: String }],
    difficulty: { type: String, required: true },
    createdAt: { type: String, required: true },
    updatedAt: { type: String, required: true },
  },
  { _id: false }
);

export const TrainingTemplateModel = model<TrainingTemplateDoc>(
  "TrainingTemplate",
  trainingTemplateSchema,
  "trainingTemplates"
);
