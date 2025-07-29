import React from "react";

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
                    {/* Cancel Button */}
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-[15px] border border-[#5F6F65] bg-[#E8EEE6] text-[#5F6F65] hover:bg-[#DDE5DC] cursor-pointer transition"
                    >
                        Cancel
                    </button>

                    {/* Delete Button */}
                    <button
                        onClick={onConfirm}
                        className="px-4 py-2 ro
                        
                        unded-[15px] border border-[#B91C1C] bg-[#FEE2E2] text-[#B91C1C] hover:bg-[#FECACA] cursor-pointer transition"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteConfirmationModal;
