/**
 * @fileoverview SQS test page for testing message queue functionality.
 * Provides interface for sending test messages through the SQS error notification system.
 * @author InvoSys Team
 * @version 1.0.0
 */

import { useState } from "react";
import api from "../api";

/**
 * SQS test component for testing message queue operations
 * @component
 * @returns {React.JSX.Element} Test form for sending SQS messages
 */
export default function SqsTest() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  /**
   * Handles form submission for sending test messages
   * @async
   * @function handleSubmit
   * @param {Event} e - Form submission event
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const response = await api.post("/errors/send", { email, message });
      setStatus(response.data.message || "Message sent successfully");
    } catch (error) {
      setStatus("Error sending message");
      console.error(error);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Send Message</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-2 border rounded"
          required
        ></textarea>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          Send
        </button>
      </form>
      {status && <p className="mt-2 text-sm">{status}</p>}
    </div>
  );
}
