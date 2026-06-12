import { useState } from 'react';
import { validateStudent } from '../../utils/validators';

const initialForm = {
  fullName: '',
  age: '',
  gender: '',
  class: '',
  schoolName: '',
  parentName: '',
  parentContact: '',
  address: '',
};

const StudentForm = ({ initialData, onSubmit, loading, submitLabel = 'Save Student' }) => {
  const [form, setForm] = useState(initialData || initialForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateStudent({
      ...form,
      age: Number(form.age),
    });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit({ ...form, age: Number(form.age) });
  };

  const fields = [
    { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Enter student full name' },
    { name: 'age', label: 'Age', type: 'number', placeholder: 'Enter age', min: 3, max: 25 },
    { name: 'class', label: 'Class', type: 'text', placeholder: 'e.g. Class 8' },
    { name: 'schoolName', label: 'School Name', type: 'text', placeholder: 'Enter school name' },
    { name: 'parentName', label: 'Parent Name', type: 'text', placeholder: 'Enter parent/guardian name' },
    { name: 'parentContact', label: 'Parent Contact', type: 'tel', placeholder: 'Enter contact number' },
    { name: 'address', label: 'Address', type: 'textarea', placeholder: 'Enter full address', fullWidth: true },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className={field.fullWidth ? 'md:col-span-2' : ''}>
            <label className="mb-2 block text-sm font-medium text-slate-700">{field.label}</label>
            {field.type === 'textarea' ? (
              <textarea
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                rows={3}
                placeholder={field.placeholder}
                className={`input-field resize-none ${errors[field.name] ? 'border-red-400 focus:border-red-400 focus:ring-red-400/10' : ''}`}
              />
            ) : (
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                min={field.min}
                max={field.max}
                placeholder={field.placeholder}
                className={`input-field ${errors[field.name] ? 'border-red-400 focus:border-red-400 focus:ring-red-400/10' : ''}`}
              />
            )}
            {errors[field.name] && (
              <p className="mt-1 text-xs text-red-500">{errors[field.name]}</p>
            )}
          </div>
        ))}

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Gender</label>
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className={`input-field ${errors.gender ? 'border-red-400' : ''}`}
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <p className="mt-1 text-xs text-red-500">{errors.gender}</p>}
        </div>
      </div>

      <div className="flex justify-end gap-3 border-t border-slate-100 pt-6">
        <button type="submit" disabled={loading} className="btn-primary min-w-[140px]">
          {loading ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
