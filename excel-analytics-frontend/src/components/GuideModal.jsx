import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiUploadCloud, FiMousePointer, FiDownload } from 'react-icons/fi';

function GuideModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="glass-card w-full max-w-2xl text-left relative"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
            >
              <FiX size={24} />
            </button>
            <h2 className="text-2xl font-bold text-white mb-6">🚀 Quick Start Guide</h2>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-4">
                <FiUploadCloud className="text-purple-400 text-2xl mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white">1. Upload Your Data</h3>
                  <p>Drag and drop an Excel file (.xlsx or .xls) onto the upload area, or click to browse from your computer.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <FiMousePointer className="text-purple-400 text-2xl mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white">2. Select Your Axes</h3>
                  <p>Once uploaded, use the dropdown menus to choose which columns you want to plot on the X and Y axes. Choose a chart type that best fits your data.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <FiDownload className="text-purple-400 text-2xl mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white">3. Download Your Chart</h3>
                  <p>When you're happy with the visualization, you can download it as a high-quality PNG image or a PDF document.</p>
                </div>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default GuideModal;