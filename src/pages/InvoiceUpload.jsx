import { useState } from "react";
import axios from "axios";
import Sidebar from "../components/SidebarUser";
import QR from "../components/QR";
import AddFile from "./AddFile";

function InvoiceUpload() {
  return (
    <div className="bg-white w-[calc(100vw-320px)] ml-[320px] p-4 rounded-lg">
      <Sidebar />
      <div className="grid grid-cols-2 gap-1 items-center ml-30 mt-10">
        <QR />
        <AddFile />
      </div>
    </div>
  );
}

export default InvoiceUpload;
