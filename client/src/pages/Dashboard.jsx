import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users,
  UserPlus,
  GraduationCap,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import { studentAPI } from '../services/api';
import StatCard from '../components/ui/StatCard';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import toast from 'react-hot-toast';

const COLORS = ['#2563eb', '#0ea5e9', '#6366f1', '#06b6d4'];

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentAPI
      .getStats()
      .then(({ data }) => setStats(data.data))
      .catch(() => toast.error('Failed to load dashboard data'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const genderData = stats?.genderStats?.map((g) => ({
    name: g._id,
    value: g.count,
  })) || [];

  const classData = stats?.classStats?.map((c) => ({
    name: c._id,
    students: c.count,
  })) || [];

  const monthlyData = stats?.monthlyStats?.map((m) => ({
    name: `${monthNames[m._id.month - 1]} ${m._id.year}`,
    enrolled: m.count,
  })) || [];

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="font-display text-2xl font-bold text-slate-900">Dashboard</h2>
        <p className="text-slate-500">Overview of your student management system</p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Students" value={stats?.totalStudents || 0} icon={Users} color="blue" delay={0} />
        <StatCard title="Average Age" value={stats?.averageAge || 0} icon={GraduationCap} color="sky" delay={0.1} />
        <StatCard title="Classes" value={classData.length} icon={TrendingUp} color="indigo" delay={0.2} />
        <StatCard
          title="This Month"
          value={monthlyData[monthlyData.length - 1]?.enrolled || 0}
          icon={UserPlus}
          color="cyan"
          delay={0.3}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <h3 className="mb-6 font-display text-lg font-semibold text-slate-900">Students by Class</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={classData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
              />
              <Bar dataKey="students" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <h3 className="mb-6 font-display text-lg font-semibold text-slate-900">Gender Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={genderData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {genderData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {monthlyData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <h3 className="mb-6 font-display text-lg font-semibold text-slate-900">Enrollment Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: '12px' }} />
              <Line type="monotone" dataKey="enrolled" stroke="#2563eb" strokeWidth={3} dot={{ fill: '#2563eb' }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card"
      >
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-slate-900">Recently Added Students</h3>
          <Link to="/students" className="flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {stats?.recentStudents?.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-slate-500">
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">Class</th>
                  <th className="pb-3 font-medium">School</th>
                  <th className="pb-3 font-medium">Added</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentStudents.map((student) => (
                  <tr key={student._id} className="border-b border-slate-50 last:border-0">
                    <td className="py-3 font-medium text-slate-800">{student.fullName}</td>
                    <td className="py-3 text-slate-600">{student.class}</td>
                    <td className="py-3 text-slate-600">{student.schoolName}</td>
                    <td className="py-3 text-slate-500">
                      {new Date(student.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="py-8 text-center text-slate-500">No students added yet. Start by adding your first student!</p>
        )}
      </motion.div>
    </div>
  );
};

export default Dashboard;
