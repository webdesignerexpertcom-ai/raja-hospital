'use client'
import { FaExclamationTriangle } from 'react-icons/fa'

export default function ConfirmModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = 'Are you sure?', 
  message = 'This action cannot be undone.' 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  onConfirm: () => void, 
  title?: string, 
  message?: string 
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-brand-dark/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full border border-gray-100 animate-scale-up">
        <div className="w-16 h-16 bg-red-50 text-brand-red rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
          <FaExclamationTriangle />
        </div>
        <h3 className="text-xl font-bold text-brand-dark text-center mb-2">{title}</h3>
        <p className="text-gray-500 text-center mb-8">{message}</p>
        
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={onClose}
            className="px-6 py-3 rounded-xl border border-gray-200 font-bold text-gray-400 hover:bg-gray-50 transition-all"
          >
            Cancel
          </button>
          <button 
            onClick={() => { onConfirm(); onClose(); }}
            className="px-6 py-3 rounded-xl bg-brand-red text-white font-bold hover:bg-red-600 shadow-lg shadow-red-200 transition-all"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
