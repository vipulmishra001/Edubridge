export const validateStudent = (form) => {
  const errors = {};

  if (!form.fullName?.trim()) errors.fullName = 'Full name is required';
  if (!form.age || form.age < 3 || form.age > 25) errors.age = 'Age must be between 3 and 25';
  if (!form.gender) errors.gender = 'Gender is required';
  if (!form.class?.trim()) errors.class = 'Class is required';
  if (!form.schoolName?.trim()) errors.schoolName = 'School name is required';
  if (!form.parentName?.trim()) errors.parentName = 'Parent name is required';
  if (!form.parentContact?.trim()) {
    errors.parentContact = 'Parent contact is required';
  } else if (!/^[\d\s+\-()]{7,15}$/.test(form.parentContact.trim())) {
    errors.parentContact = 'Enter a valid contact number';
  }
  if (!form.address?.trim()) errors.address = 'Address is required';

  return errors;
};

export const validateLogin = (form) => {
  const errors = {};
  if (!form.email?.trim()) errors.email = 'Email is required';
  else if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = 'Enter a valid email';
  if (!form.password) errors.password = 'Password is required';
  else if (form.password.length < 6) errors.password = 'Password must be at least 6 characters';
  return errors;
};
