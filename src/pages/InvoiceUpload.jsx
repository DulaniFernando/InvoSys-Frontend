import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Sidebar from "../components/SidebarUser";
import AddFile from "./AddFile";

function InvoiceUpload() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Get resolving_error param from URL
  const [searchParams] = useSearchParams();
  const resolvingErrorId = searchParams.get("resolving_error");

  const leftOffset = isSidebarOpen ? "ml-[680px]" : "ml-16";

  return (
    <div className="relative min-h-screen">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      <div
        className={`absolute top-0 ${leftOffset} flex justify-center items-center min-h-screen`}
      >
        <div className="w-full max-w-3xl px-6">
          {/* Keep resolveErrorId prop */}
          <AddFile resolvingErrorId={resolvingErrorId} />
        </div>
      </div>
    </div>
  );
}

export default InvoiceUpload;
