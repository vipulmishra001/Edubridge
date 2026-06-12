import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Pencil,
  Trash2,
  User,
  Calendar,
  School,
  Phone,
  MapPin,
  Users,
} from 'lucide-react';
import { studentAPI } from '../services/api';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Modal from '../components/ui/Modal';

const DetailItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-4 rounded-xl bg-slate-50 p-4">
    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary-600">
      <Icon className="h-5 w-5" />
    </div>
    <div>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-0.5 font-medium text-slate-800">{value}</p>
    </div>
  </div>
);

const StudentDetails = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDelete, setShowDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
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

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await studentAPI.delete(id);
      toast.success('Student deleted successfully');
      navigate('/students');
    } catch {
      toast.error('Failed to delete student');
    } finally {
      setDeleting(false);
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
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <button
            onClick={() => navigate('/students')}
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Students
          </button>
          <h2 className="font-display text-2xl font-bold text-slate-900">{student.fullName}</h2>
          <p className="text-slate-500">Student profile details</p>
        </div>
        <div className="flex gap-3">
          <Link to={`/students/${id}/edit`} className="btn-secondary !px-4 !py-2">
            <Pencil className="h-4 w-4" />
            Edit
          </Link>
          <button onClick={() => setShowDelete(true)} className="btn-danger">
            <Trash2 className="h-4 w-4" />
            Delete
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="mb-6 flex items-center gap-4 border-b border-slate-100 pb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 text-2xl font-bold text-white">
            {student.fullName.charAt(0)}
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-slate-900">{student.fullName}</h3>
            <p className="text-slate-500">
              {student.class} &bull; {student.schoolName}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <DetailItem icon={User} label="Full Name" value={student.fullName} />
          <DetailItem icon={Calendar} label="Age" value={`${student.age} years`} />
          <DetailItem icon={Users} label="Gender" value={student.gender} />
          <DetailItem icon={School} label="Class" value={student.class} />
          <DetailItem icon={School} label="School Name" value={student.schoolName} />
          <DetailItem icon={User} label="Parent Name" value={student.parentName} />
          <DetailItem icon={Phone} label="Parent Contact" value={student.parentContact} />
          <DetailItem icon={MapPin} label="Address" value={student.address} />
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-400">
          Added on {new Date(student.createdAt).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </div>
      </motion.div>

      <Modal isOpen={showDelete} onClose={() => setShowDelete(false)} title="Delete Student">
        <p className="text-slate-600">
          Are you sure you want to delete <strong>{student.fullName}</strong>? This action cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={() => setShowDelete(false)} className="btn-secondary !px-4 !py-2">
            Cancel
          </button>
          <button onClick={handleDelete} disabled={deleting} className="btn-danger">
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default StudentDetails;
