import mongoose, { Schema, Document } from 'mongoose';

export interface IBloodRequest extends Document {
  patientName: string;
  bloodGroup: string;
  hospital: string;
  division: string;
  district: string;
  upazila?: string;
  contactNumber: string;
  requiredDate: Date;
  message: string;
  createdBy: mongoose.Types.ObjectId;
  status: 'Active' | 'Completed' | 'Cancelled';
  createdAt: Date;
  updatedAt: Date;
}

const bloodRequestSchema = new Schema<IBloodRequest>(
  {
    patientName: {
      type: String,
      required: [true, 'Please provide patient name'],
      trim: true,
    },
    bloodGroup: {
      type: String,
      enum: ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'],
      required: [true, 'Please select blood group needed'],
    },
    hospital: {
      type: String,
      required: [true, 'Please provide hospital name'],
      trim: true,
    },
    division: {
      type: String,
      required: [true, 'Please select division'],
      trim: true,
    },
    district: {
      type: String,
      required: [true, 'Please select district'],
      trim: true,
    },
    upazila: {
      type: String,
      trim: true,
    },
    contactNumber: {
      type: String,
      required: [true, 'Please provide contact number'],
      trim: true,
    },
    requiredDate: {
      type: Date,
      required: [true, 'Please provide required date'],
    },
    message: {
      type: String,
      trim: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['Active', 'Completed', 'Cancelled'],
      default: 'Active',
    },
  },
  { timestamps: true }
);

// Index for search
bloodRequestSchema.index({ bloodGroup: 1, status: 1 });
bloodRequestSchema.index({ division: 1, district: 1 });
bloodRequestSchema.index({ createdAt: -1 });

const BloodRequest = mongoose.models.BloodRequest ||
  mongoose.model<IBloodRequest>('BloodRequest', bloodRequestSchema);

export default BloodRequest;
