import { Plan } from '@/type';
import mongoose, { Schema, Document } from 'mongoose';

export interface ITravelPlan extends Document {
  destination: string;
  totalDays: number;
  budget: number;
  planData: Plan;
  createdAt: Date;
  updatedAt: Date;
}

const TravelPlanSchema: Schema = new Schema(
  {
    destination: {
      type: String,
      required: true,
      trim: true,
    },
    totalDays: {
      type: Number,
      required: true,
    },
    budget: {
      type: Number,
      required: true,
    },
    planData: {
      type: Schema.Types.Mixed,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Create a compound index for efficient querying
TravelPlanSchema.index(
  { destination: 1, totalDays: 1, budget: 1 },
  { unique: true }
);

// Create a text index for destination search
TravelPlanSchema.index({ destination: 'text' });

export default mongoose.models.TravelPlan ||
  mongoose.model<ITravelPlan>('TravelPlan', TravelPlanSchema);
