import { Schema, model } from "mongoose";

interface SectionDoc {
  _id: string;
  title: string;
  moduleId: string;
}

const sectionSchema = new Schema<SectionDoc>(
  {
    _id: { type: String },
    title: { type: String, required: true },
    moduleId: { type: String, required: true, index: true },
  },
  { _id: false }
);

export const SectionModel = model<SectionDoc>("Section", sectionSchema, "sections");
