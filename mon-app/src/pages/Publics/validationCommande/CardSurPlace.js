import React from 'react';

const CardSurPlace = ({email,setEmail, phone, setPhone}) => {
    return (
        <>
            <div className="p-4 mt-4 w-100 mb-3 mx-auto bg-white-100 border rounded-xl shadow-md ">
                <h2 className="text-lg font-medium pb-4 text-orange-600">Mode Payement</h2>
                <div className='pl-5'>
                    Payer sur place
                </div>

            </div>
            <div className="p-4 mt-4 max-w-3xl mb-3 mx-auto bg-white-100 border rounded-xl shadow-md ">

                <h2 className="text-lg font-medium pb-4 text-orange-600">Information personel</h2>
                <div className='flex'>
                    <div className='flex'>
                        <label className="mx-4 font-medium pt-2">Téléphone</label>
                        <input
                            type="text"
                            placeholder="Téléphone"
                             value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                    <div className='flex'>
                        <label className="mx-5 font-medium pt-2">Email</label>
                        <input
                            type="text"
                            placeholder="Email"
                            value={email}
                             onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

export default CardSurPlace;