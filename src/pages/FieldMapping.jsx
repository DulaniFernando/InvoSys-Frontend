/**
 * @fileoverview ERP field mapping configuration page for mapping user fields to ERP system fields.
 * Allows administrators to configure dynamic field mappings between extracted data and ERP.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useState, useEffect } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/SidebarUser";
import FieldIcon from "../assets/Field.svg";

/**
 * ERP mapping configuration component with sidebar navigation
 * @component
 * @returns {React.JSX.Element} Field mapping interface with form and sidebar
 */
export default function ERPMappingWithSidebar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  /**
   * Toggles the sidebar visibility state
   * @function toggleSidebar
   */
  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const [erpFields, setErpFields] = useState({ header: [], documentLines: [] });
  const [mapping, setMapping] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    /**
     * Loads ERP fields from API and initializes mapping configuration
     * @async
     * @function loadERPFields
     */
    api
      .get("/field-mapping/erp-fields")
      .then((res) => {
        const header = res.data.erp_fields.header_fields || [];
        const documentLines = res.data.erp_fields.line_fields || [];

        const extendedHeader = [...header, "Invoice ID"];

        const initialMapping = {};
        [...extendedHeader, ...documentLines].forEach((field) => {
          initialMapping[field] = "";
        });

        setErpFields({ header: extendedHeader, documentLines });
        setMapping(initialMapping);
      })
      .catch((err) => {
        console.error("Failed to load ERP fields:", err);
        setErpFields({ header: [], documentLines: [] });
      });
  }, []);

  /**
   * Updates field mapping for a specific ERP field
   * @function updateMapping
   * @param {string} erpField - The ERP field name
   * @param {string} userValue - The user-defined field value to map to
   */
  const updateMapping = (erpField, userValue) => {
    setMapping((prev) => ({ ...prev, [erpField]: userValue }));
  };

  /**
   * Handles form submission for saving field mappings
   * @async
   * @function handleSubmit
   * @param {Event} e - Form submission event
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    for (const [erp, user] of Object.entries(mapping)) {
      if (!user.trim()) {
        return alert(`Please enter a value for ERP field "${erp}"`);
      }
    }

    const reversedHeaderMapping = {};
    const reversedLineMapping = {};

    erpFields.header.forEach((erpField) => {
      const userValue = mapping[erpField].trim();
      reversedHeaderMapping[userValue] = erpField;
    });

    erpFields.documentLines.forEach((erpField) => {
      const userValue = mapping[erpField].trim();
      reversedLineMapping[userValue] = erpField;
    });

    const finalMapping = {
      vendor_id: null,
      mapping: {
        ...reversedHeaderMapping,
        DocumentLines: reversedLineMapping,
      },
    };

    try {
      await api.post("/field-mapping/erp-fields_mapping", finalMapping);
      setMessage("✅ Mapping saved successfully!");
    } catch (err) {
      console.error(
        "Failed to save mapping:",
        err.response?.data || err.message
      );
      setMessage("❌ Failed to save mapping");
    }
  };

  return (
    <div className="flex bg-[#f8f9fa] h-screen overflow-hidden">
      {/* Sidebar */}
      <div
        className={`fixed md:relative z-50 transition-transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      </div>

      {/* Mobile overlay when sidebar is open */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Main content */}
      <div
        className={`flex-1 transition-all duration-300 h-screen overflow-hidden ${
          isSidebarOpen ? "md:ml-64" : "md:ml-0"
        }`}
      >
        <div className="p-4 sm:p-6 lg:p-8 h-full overflow-y-auto">
          <div className="flex justify-center items-start min-h-full">
            <div className="w-full max-w-4xl">
              {/* Mobile menu button */}
              <button
                onClick={toggleSidebar}
                className="md:hidden mb-4 text-gray-600 focus:outline-none"
              >
                ☰
              </button>

              {/* Header */}
              <div className="mb-6">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold flex items-center gap-3 text-gray-800 mb-2">
                  <img
                    src={FieldIcon}
                    alt="Field Mapping"
                    className="w-8 h-8"
                  />
                  ERP Field Mapping
                </h1>
                <p className="text-gray-600 text-sm sm:text-base">
                  Configure field mappings between your system and ERP
                </p>
              </div>

              {/* Main Form Card */}
              <div className="bg-[#EEF4EF] p-4 sm:p-6 lg:p-8 rounded-xl shadow-lg border border-gray-200">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {erpFields.header.length === 0 &&
                  erpFields.documentLines.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                      <div className="w-16 h-16 mb-4 opacity-50">
                        <img
                          src={FieldIcon}
                          alt="Loading"
                          className="w-full h-full"
                        />
                      </div>
                      <p className="text-lg font-medium">
                        Loading ERP fields...
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* Header Fields Section */}
                      <div className="mb-8">
                        <h3 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2 text-[#050708]">
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                          Header Fields
                        </h3>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                          {erpFields.header.map((field) => (
                            <div key={field} className="group">
                              <label
                                htmlFor={field}
                                className="block text-sm sm:text-base font-semibold text-[#050708] mb-2"
                              >
                                {field}
                              </label>
                              <input
                                id={field}
                                type="text"
                                value={mapping[field] || ""}
                                onChange={(e) =>
                                  updateMapping(field, e.target.value)
                                }
                                placeholder={`Enter value for ${field}`}
                                required
                                className="block w-full h-12 sm:h-[50px] px-3 py-2 border border-[#D9E1E7] rounded-xl bg-white text-[#809FB8] text-sm sm:text-[15px] focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent transition-all group-hover:border-[#5F6F65]"
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Document Line Fields Section */}
                      <div className="mb-8">
                        <h3 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2 text-[#050708]">
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
                            />
                          </svg>
                          Document Line Fields
                        </h3>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                          {erpFields.documentLines.map((field) => (
                            <div key={field} className="group">
                              <label
                                htmlFor={field}
                                className="block text-sm sm:text-base font-semibold text-[#050708] mb-2"
                              >
                                {field}
                              </label>
                              <input
                                id={field}
                                type="text"
                                value={mapping[field] || ""}
                                onChange={(e) =>
                                  updateMapping(field, e.target.value)
                                }
                                placeholder={`Enter value for ${field}`}
                                required
                                className="block w-full h-12 sm:h-[50px] px-3 py-2 border border-[#D9E1E7] rounded-xl bg-white text-[#809FB8] text-sm sm:text-[15px] focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent transition-all group-hover:border-[#5F6F65]"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={
                        erpFields.header.length === 0 &&
                        erpFields.documentLines.length === 0
                      }
                      className="w-full h-12 sm:h-[50px] bg-[#5F6F65] rounded-xl text-white text-sm sm:text-[15px] font-semibold hover:bg-[#99B2C6] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] shadow-md hover:shadow-lg"
                    >
                      Save Mapping
                    </button>
                  </div>

                  {/* Success/Error Message */}
                  {message && (
                    <div className="text-center mt-4">
                      <p
                        className={`text-sm sm:text-[15px] font-semibold px-4 py-2 rounded-lg ${
                          message.includes("✅")
                            ? "bg-green-100 text-green-700 border border-green-200"
                            : "bg-red-100 text-red-700 border border-red-200"
                        }`}
                      >
                        {message}
                      </p>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
