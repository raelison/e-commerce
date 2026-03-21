import { Button } from '@mantine/core';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const TableList = () => {
    let navigate = useNavigate();

    const edit = (Tid) => {
        navigate("./edit/"+Tid);
    }
    return (
        <div>
            Table liste
            <Button onClick={() => edit(3)}>table 3</Button>
        </div>
    );
};

export default TableList;