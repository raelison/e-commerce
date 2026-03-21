import React, { useEffect, useState } from 'react';
import { clientServise } from '../../../_services/client.servise';

const Client = () => {

    const [client,setClient] = useState([]);

    useEffect(() => {
        clientServise.getAllClient()
            .then( res => {
                console.log(res)
                setClient(res.data.data)
            })
            .catch(err => console.log(err))
    }, [] );

    return (
        <div>
            Client
        </div>
    );
};

export default Client;