/**
 * @fileoverview Modal component for confirming delete operations.
 * Provides a standardized confirmation dialog for destructive actions.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React from "react";

/**
 * Delete confirmation modal component with consistent styling
 * @component
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Whether the modal is currently open
 * @param {Function} props.onClose - Callback function when modal is closed/cancelled
 * @param {Function} props.onConfirm - Callback function when delete is confirmed
 * @returns {React.JSX.Element|null} Modal dialog or null if not open
 */
const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center z-50">
      <div className="p-8 rounded-xl border border-gray-300 shadow-[0_4px_12px_rgba(0,0,0,0.1)] bg-[#EDEDED] text-[#5F6F65]">
        <h2 className="text-lg font-semibold">Are you sure?</h2>
        <p className="mt-2">
          Do you really want to delete this? This action cannot be undone.
        </p>
        <div className="mt-4 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-[15px] border border-[#5F6F65] bg-[#E8EEE6] text-[#5F6F65] hover:bg-[#DDE5DC] cursor-pointer transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-[15px] border border-[#B91C1C] bg-[#FEE2E2] text-[#B91C1C] hover:bg-[#FECACA] cursor-pointer transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
