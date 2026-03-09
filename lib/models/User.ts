import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  studentId: string;
  email: string;
  password: string;
  phone: string;
  bloodGroup: string;
  dateOfBirth: Date;
  division: string;
  district: string;
  upazila: string;
  address: string;
  lastDonationDate: Date | null;
  availabilityStatus: 'Available' | 'Not Available';
  role: 'donor' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
    },
    studentId: {
      type: String,
      required: [true, 'Please provide a student ID'],
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 6,
      select: false,
    },
    phone: {
      type: String,
      required: [true, 'Please provide a phone number'],
      trim: true,
    },
    bloodGroup: {
      type: String,
      enum: ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'],
      required: [true, 'Please select a blood group'],
    },
    dateOfBirth: {
      type: Date,
      required: [true, 'Please provide your date of birth'],
    },
    division: {
      type: String,
      required: [true, 'Please select a division'],
      trim: true,
    },
    district: {
      type: String,
      required: [true, 'Please select a district'],
      trim: true,
    },
    upazila: {
      type: String,
      trim: true,
    },
    address: {
      type: String,
      required: [true, 'Please provide your full address'],
      trim: true,
    },
    lastDonationDate: {
      type: Date,
      default: null,
    },
    availabilityStatus: {
      type: String,
      enum: ['Available', 'Not Available'],
      default: 'Available',
    },
    role: {
      type: String,
      enum: ['donor', 'admin'],
      default: 'donor',
    },
  },
  { timestamps: true }
);

// Index for search optimization
userSchema.index({ bloodGroup: 1, division: 1, district: 1, availabilityStatus: 1 });
userSchema.index({ email: 1 });
userSchema.index({ studentId: 1 });

const User = mongoose.models.User || mongoose.model<IUser>('User', userSchema);
export default User;
