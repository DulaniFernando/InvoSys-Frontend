import React, { useState, useEffect } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/SidebarUser"; // import the Sidebar

export default function ERPMappingWithSidebar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const [erpFields, setErpFields] = useState({ header: [], DocumentLines: [] });
  const [mapping, setMapping] = useState({});
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("http://localhost:8000/field-mapping/erp-fields", {
        withCredentials: true,
      })
      .then((res) => {
        console.log("ERP fields response:", res.data.erp_fields);

        const header = res.data.erp_fields.header_fields || [];
        const DocumentLines = res.data.erp_fields.line_fields || [];

        // ✅ Add custom field "Invoice ID" manually to header
        const extendedHeader = [...header, "Invoice ID"];

        const initialMapping = {};
        [...extendedHeader, ...DocumentLines].forEach((field) => {
          initialMapping[field] = "";
        });

        setErpFields({ header: extendedHeader, DocumentLines });
        setMapping(initialMapping);
      })
      .catch((err) => {
        console.error("Failed to load ERP fields:", err);
        setErpFields({ header: [], DocumentLines: [] });
      });
  }, []);

  const updateMapping = (erpField, userValue) => {
    setMapping((prev) => ({ ...prev, [erpField]: userValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    for (const [erp, user] of Object.entries(mapping)) {
      if (!user.trim()) {
        return alert(`Please enter a value for ERP field "${erp}"`);
      }
    }

    // Reverse the mapping: user-defined name as key, ERP field as value
    const reversedHeaderMapping = {};
    const reversedLineMapping = {};

    erpFields.header.forEach((erpField) => {
      const userValue = mapping[erpField].trim();
      reversedHeaderMapping[userValue] = erpField;
    });

    erpFields.DocumentLines.forEach((erpField) => {
      const userValue = mapping[erpField].trim();
      reversedLineMapping[userValue] = erpField;
    });

    const finalMapping = {
      mapping: {
        ...reversedHeaderMapping,
        DocumentLines: reversedLineMapping,
      },
      vendor_id: null, // add vendor selection if needed
    };

    try {
      await api.post(
        "http://localhost:8000/field-mapping/erp-fields_mapping",
        finalMapping,
        { withCredentials: true }
      );
      setMessage("✅ Mapping saved successfully!");
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to save mapping");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      <main
        className={`flex-grow ml-0 md:ml-[320px] transition-all duration-300 p-6 bg-gray-50 min-h-screen`}
      >
        <div className="max-w-screen-md mx-auto bg-[#EEF4EF] p-8 rounded-[20px] shadow-md">
          <h2 className="text-[22px] font-bold text-[#050708] mb-6">
            ERP Field Mapping
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {erpFields.header.length === 0 &&
            erpFields.DocumentLines.length === 0 ? (
              <p className="text-gray-500">Loading ERP fields...</p>
            ) : (
              <>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Header Fields</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {erpFields.header.map((field) => (
                      <div key={field}>
                        <label
                          htmlFor={field}
                          className="block text-[18px] font-semibold text-[#050708] mb-1"
                        >
                          {field}
                        </label>
                        <input
                          id={field}
                          type="text"
                          value={mapping[field] || ""}
                          onChange={(e) => updateMapping(field, e.target.value)}
                          placeholder={`Enter value for ${field}`}
                          required
                          className="block w-full h-[50px] px-3 py-2 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mt-8 mb-2">
                    Document Line Fields
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {erpFields.DocumentLines.map((field) => (
                      <div key={field}>
                        <label
                          htmlFor={field}
                          className="block text-[18px] font-semibold text-[#050708] mb-1"
                        >
                          {field}
                        </label>
                        <input
                          id={field}
                          type="text"
                          value={mapping[field] || ""}
                          onChange={(e) => updateMapping(field, e.target.value)}
                          placeholder={`Enter value for ${field}`}
                          required
                          className="block w-full h-[50px] px-3 py-2 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={
                erpFields.header.length === 0 &&
                erpFields.DocumentLines.length === 0
              }
              className="w-full h-[50px] bg-[#5F6F65] rounded-[15px] text-white text-[15px] font-semibold hover:bg-[#99B2C6] transition duration-300 disabled:opacity-50"
            >
              Save Mapping
            </button>

            {message && (
              <p className="text-center mt-4 text-[15px] font-semibold text-[#050708]">
                {message}
              </p>
            )}
          </form>
        </div>
      </main>
    </div>
  );
}
