import { Schema, model } from "mongoose";

interface TopicDoc {
  _id: string;
  title: string;
  sectionId: string;
}

const topicSchema = new Schema<TopicDoc>(
  {
    _id: { type: String },
    title: { type: String, required: true },
    sectionId: { type: String, required: true, index: true },
  },
  { _id: false }
);

export const TopicModel = model<TopicDoc>("Topic", topicSchema, "topics");
