/**
 * @fileoverview Admin page for managing invoice field configurations.
 * Provides interface for adding, editing, and deleting field mappings used in invoice processing.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import DisplayFields from "../components/DisplayFields";

/**
 * Admin field management page component
 * @component
 * @returns {React.JSX.Element} Admin interface for field configuration management
 */
const AdminAddField = () => {
  const [isNavbarOpen, setIsNavbarOpen] = useState(true);

  /**
   * Toggles the navbar visibility state
   * @function toggleNavbar
   */
  const toggleNavbar = () => setIsNavbarOpen(!isNavbarOpen);

  return (
    <div className="flex bg-[#f8f9fa] h-screen overflow-hidden">
      <div
        className={`fixed md:relative z-50 transition-transform duration-300 ease-in-out ${
          isNavbarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />
      </div>

      {isNavbarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={toggleNavbar}
        />
      )}

      <div
        className={`flex-1 transition-all duration-300 h-screen overflow-hidden ${
          isNavbarOpen ? "md:ml-80" : "md:ml-0"
        }`}
      >
        <div className="p-4 sm:p-6 lg:p-8 h-full overflow-y-auto">
          <div className="flex flex-col items-center justify-start min-h-full">
            <div className="w-full max-w-7xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleNavbar}
                  className="md:hidden text-gray-600 focus:outline-none mr-4"
                >
                  ☰
                </button>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold flex items-center gap-3 text-gray-800">
                  Field Manager
                </h1>
              </div>
            </div>

            {/* Main Content */}
            <div className="w-full max-w-7xl">
              <DisplayFields />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAddField;
