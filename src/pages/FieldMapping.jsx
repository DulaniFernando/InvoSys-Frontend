import React, { useState, useEffect } from "react";
import axios from "axios";

export default function ERPMappingForm() {
  const [erpFields, setErpFields] = useState([]);
  const [vendorId, setVendorId] = useState("");
  const [invoiceFieldInput, setInvoiceFieldInput] = useState("");
  const [mapping, setMapping] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:8000/field-mapping/erp-fields")
      .then((res) => {
        setErpFields(res.data.erp_fields || []);
      })
      .catch((err) => console.error(err));
  }, []);

  // Add new invoice field key to mapping with empty ERP field selected
  const addInvoiceField = () => {
    const trimmed = invoiceFieldInput.trim();
    if (!trimmed) return alert("Enter invoice field name");
    if (mapping[trimmed]) return alert("This invoice field is already added");
    setMapping({ ...mapping, [trimmed]: "" });
    setInvoiceFieldInput("");
  };

  // Update ERP field selection for an invoice field
  const updateMapping = (invField, erpField) => {
    setMapping({ ...mapping, [invField]: erpField });
  };

  // Submit mapping to backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!vendorId.trim()) return alert("Please enter vendor ID");

    // Optional: validate all ERP fields selected
    for (const [inv, erp] of Object.entries(mapping)) {
      if (!erp) return alert(`Select ERP field for invoice field "${inv}"`);
    }

    try {
      await axios.post(
        "http://localhost:8000/field-mapping/erp-fields_mapping",
        {
          vendor_id: vendorId,
          mapping: mapping,
        }
      );
      setMessage("Mapping saved successfully!");
    } catch (err) {
      console.error(err);
      setMessage("Failed to save mapping");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "auto" }}>
      <h2>ERP Field Mapping</h2>

      <div>
        <label>
          Vendor ID:
          <input
            type="text"
            value={vendorId}
            onChange={(e) => setVendorId(e.target.value)}
            style={{ marginLeft: 10 }}
          />
        </label>
      </div>

      <div style={{ marginTop: 20 }}>
        <input
          type="text"
          placeholder="Enter invoice field name"
          value={invoiceFieldInput}
          onChange={(e) => setInvoiceFieldInput(e.target.value)}
        />
        <button
          type="button"
          onClick={addInvoiceField}
          style={{ marginLeft: 10 }}
        >
          Add Invoice Field
        </button>
      </div>

      <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
        {Object.entries(mapping).length === 0 && (
          <p>Add invoice fields above.</p>
        )}

        {Object.entries(mapping).map(([invField, erpField]) => (
          <div key={invField} style={{ marginBottom: 10 }}>
            <label>
              {invField} &nbsp;→&nbsp;
              <select
                value={erpField}
                onChange={(e) => updateMapping(invField, e.target.value)}
                required
              >
                <option value="">Select ERP Field</option>
                {erpFields.map((field) => (
                  <option key={field} value={field}>
                    {field}
                  </option>
                ))}
              </select>
            </label>
          </div>
        ))}

        <button
          type="submit"
          disabled={Object.entries(mapping).length === 0 || !vendorId.trim()}
          style={{ marginTop: 20 }}
        >
          Save Mapping
        </button>
      </form>

      {message && <p style={{ marginTop: 20 }}>{message}</p>}
    </div>
  );
}
