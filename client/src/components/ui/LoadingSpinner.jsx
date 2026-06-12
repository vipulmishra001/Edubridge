import { motion } from 'framer-motion';

const sizes = {
  sm: 'h-5 w-5 border-2',
  md: 'h-8 w-8 border-2',
  lg: 'h-12 w-12 border-[3px]',
};

const LoadingSpinner = ({ size = 'md', className = '' }) => (
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    className={`rounded-full border-primary-200 border-t-primary-600 ${sizes[size]} ${className}`}
  />
);

export default LoadingSpinner;
