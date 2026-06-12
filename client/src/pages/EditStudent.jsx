import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { studentAPI } from '../services/api';
import StudentForm from '../components/students/StudentForm';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const EditStudent = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    studentAPI
      .getById(id)
      .then(({ data }) => setStudent(data.data))
      .catch(() => {
        toast.error('Student not found');
        navigate('/students');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleSubmit = async (data) => {
    setSaving(true);
    try {
      await studentAPI.update(id, data);
      toast.success('Student updated successfully');
      navigate(`/students/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update student');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <button
          onClick={() => navigate(`/students/${id}`)}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Details
        </button>
        <h2 className="font-display text-2xl font-bold text-slate-900">Edit Student</h2>
        <p className="text-slate-500">Update student information</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <StudentForm
          initialData={student}
          onSubmit={handleSubmit}
          loading={saving}
          submitLabel="Update Student"
        />
      </motion.div>
    </div>
  );
};

export default EditStudent;
