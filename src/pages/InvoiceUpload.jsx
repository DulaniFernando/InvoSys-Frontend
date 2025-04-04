import { useState } from "react";
import Sidebar from "../components/SidebarUser";
import QR from "../components/QR";
import AddFile from "./AddFile";

function InvoiceUpload() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      <div
        className={`transition-all duration-500 ease-in-out w-full min-h-screen ${
          isSidebarOpen ? "ml-[320px] px-6" : "ml-16 px-12"
        }`}
      >
        <div
          className={`grid grid-cols-1 md:grid-cols-2 mx-auto mt-10 items-center transition-all duration-500 ease-in-out ${
            isSidebarOpen ? "gap-6 max-w-5xl" : "gap-12 max-w-7xl"
          }`}
        >
          <QR />

          <div
            className={`transition-all duration-500 ease-in-out ${
              isSidebarOpen ? "md:mr-4" : "md:mr-0"
            }`}
          >
            <AddFile />
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvoiceUpload;
