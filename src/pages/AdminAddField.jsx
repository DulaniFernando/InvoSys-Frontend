import React from 'react';
import AddField from '../components/AddField';
import DisplayFields from '../components/DisplayFields';

const AdminAddField = () => {
    return (
        <div className='flex gap-5'>
            <DisplayFields/>
            <AddField />
        </div>
    );
};

export default AdminAddField;