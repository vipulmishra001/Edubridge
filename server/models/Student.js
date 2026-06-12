import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: [3, 'Age must be at least 3'],
      max: [25, 'Age must be at most 25'],
    },
    gender: {
      type: String,
      required: [true, 'Gender is required'],
      enum: ['Male', 'Female', 'Other'],
    },
    class: {
      type: String,
      required: [true, 'Class is required'],
      trim: true,
    },
    schoolName: {
      type: String,
      required: [true, 'School name is required'],
      trim: true,
    },
    parentName: {
      type: String,
      required: [true, 'Parent name is required'],
      trim: true,
    },
    parentContact: {
      type: String,
      required: [true, 'Parent contact is required'],
      trim: true,
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true,
    },
  },
  { timestamps: true }
);

studentSchema.index({ fullName: 'text', schoolName: 'text', parentName: 'text' });

const Student = mongoose.model('Student', studentSchema);
export default Student;
