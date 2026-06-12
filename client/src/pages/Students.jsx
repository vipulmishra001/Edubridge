import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Search, Plus, Eye, Pencil, Trash2, Users } from 'lucide-react';
import { studentAPI } from '../services/api';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Modal from '../components/ui/Modal';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchStudents = async (query = '') => {
    setLoading(true);
    try {
      const { data } = await studentAPI.getAll(query);
      setStudents(data.data);
    } catch {
      toast.error('Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => fetchStudents(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await studentAPI.delete(deleteId);
      toast.success('Student deleted successfully');
      setDeleteId(null);
      fetchStudents(search);
    } catch {
      toast.error('Failed to delete student');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">Students</h2>
          <p className="text-slate-500">Manage all enrolled students</p>
        </div>
        <Link to="/students/add" className="btn-primary">
          <Plus className="h-4 w-4" />
          Add Student
        </Link>
      </div>

      <div className="card">
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, school, class, or parent..."
            className="input-field pl-11"
          />
        </div>

        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <LoadingSpinner size="lg" />
          </div>
        ) : students.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <Users className="mb-4 h-12 w-12 text-slate-300" />
            <p className="text-lg font-medium text-slate-600">No students found</p>
            <p className="mt-1 text-sm text-slate-400">
              {search ? 'Try a different search term' : 'Add your first student to get started'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-slate-500">
                  <th className="pb-3 pr-4 font-medium">Name</th>
                  <th className="pb-3 pr-4 font-medium">Age</th>
                  <th className="pb-3 pr-4 font-medium">Gender</th>
                  <th className="pb-3 pr-4 font-medium">Class</th>
                  <th className="pb-3 pr-4 font-medium">School</th>
                  <th className="pb-3 pr-4 font-medium">Parent Contact</th>
                  <th className="pb-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, i) => (
                  <motion.tr
                    key={student._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50"
                  >
                    <td className="py-4 pr-4 font-medium text-slate-800">{student.fullName}</td>
                    <td className="py-4 pr-4 text-slate-600">{student.age}</td>
                    <td className="py-4 pr-4 text-slate-600">{student.gender}</td>
                    <td className="py-4 pr-4 text-slate-600">{student.class}</td>
                    <td className="py-4 pr-4 text-slate-600">{student.schoolName}</td>
                    <td className="py-4 pr-4 text-slate-600">{student.parentContact}</td>
                    <td className="py-4">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          to={`/students/${student._id}`}
                          className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-primary-50 hover:text-primary-600"
                          title="View"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <Link
                          to={`/students/${student._id}/edit`}
                          className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-amber-50 hover:text-amber-600"
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => setDeleteId(student._id)}
                          className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Student">
        <p className="text-slate-600">Are you sure you want to delete this student? This action cannot be undone.</p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={() => setDeleteId(null)} className="btn-secondary !px-4 !py-2">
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

export default Students;
