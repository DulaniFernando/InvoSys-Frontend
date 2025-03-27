import Navbar from "../components/Navbar";
import DisplayFields from "../components/DisplayFields";

const AdminAddField = () => {
    return (
        <div className="flex flex-col lg:flex-row min-h-screen">
            <div className="w-full lg:w-[250px] bg-gray-100 min-h-screen">
                <Navbar />
            </div>
            <div className="flex-1 p-5 pl-[100px]"> {/* Added padding-left */}
                <DisplayFields />
            </div>
        </div>
    );
};

export default AdminAddField;
