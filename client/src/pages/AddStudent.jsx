import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { studentAPI } from '../services/api';
import StudentForm from '../components/students/StudentForm';

const AddStudent = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    setLoading(true);
    try {
      await studentAPI.create(data);
      toast.success('Student added successfully');
      navigate('/students');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add student');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <button
          onClick={() => navigate('/students')}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Students
        </button>
        <h2 className="font-display text-2xl font-bold text-slate-900">Add New Student</h2>
        <p className="text-slate-500">Fill in the details to enroll a new student</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <StudentForm onSubmit={handleSubmit} loading={loading} submitLabel="Add Student" />
      </motion.div>
    </div>
  );
};

export default AddStudent;
