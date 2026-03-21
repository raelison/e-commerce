import React from 'react';
import { useParams } from 'react-router-dom';

const TableEdit = () => {

    let {id} = useParams();
    return (
        <div>
            edit{id}
        </div>
    );
};

export default TableEdit;