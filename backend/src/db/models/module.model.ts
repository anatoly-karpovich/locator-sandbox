import { Schema, model } from "mongoose";

interface ModuleDoc {
  _id: string;
  title: string;
}

const moduleSchema = new Schema<ModuleDoc>(
  {
    _id: { type: String },
    title: { type: String, required: true },
  },
  { _id: false }
);

export const ModuleModel = model<ModuleDoc>("Module", moduleSchema, "modules");
