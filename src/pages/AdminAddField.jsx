import React from 'react';
import AddField from '../components/AddField';
import DisplayFields from '../components/DisplayFields';
import Navbar from "../components/Navbar";

const AdminAddField = () => {
    return (
        <div className='flex gap-5'>
            {/* <Navbar/> */}
            <DisplayFields/>
        </div>
    );
};

export default AdminAddField;