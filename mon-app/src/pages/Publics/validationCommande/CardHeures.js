import React from 'react';

const CardHeures = ({ selectedDate, setSelectedDate, listeTime, setSelectedTime, selectedTime, isTimeDisabled,address,setAddress,phone,setPhone }) => {
    return (
        <>
            {/* <div className="p-4 mt-4 max-w-3xl mb-3 pb-20 mx-auto bg-white-100 border rounded-xl shadow-md">
                <h1 className="text-lg font-medium pb-4 text-orange-600">Heure de livraison<span className='text-orange-100'>*</span></h1>
                <div className="space-y-2">
                    <div className="flex justify-start mb-6">
                        <button
                            className={`py-2 px-4 mr-6 rounded ${selectedDate === "aujourdhui" ? "bg-orange-500 text-white" : "bg-white"}`}
                            onClick={() => setSelectedDate("aujourdhui")}
                        >
                            Aujourd'hui
                        </button>
                        <button
                            className={`ml-6 py-2 px-4 rounded ${selectedDate === "demain" ? "bg-orange-500 text-white" : "bg-white"}`}
                            onClick={() => setSelectedDate("demain")}

                        >
                            Demain
                        </button>
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-5 sm:grid-cols-3 lg:grid-cols-4 xl:gap-x-8">
                        {listeTime.map(
                            item => (
                                <button
                                    key={item}
                                    className={`py-1 px-1 rounded-xl ${selectedTime === item && !isTimeDisabled(item) ? "bg-orange-300 text-white" : "font-bold border text-gray-400 bg-white"}`}
                                    onClick={() => !isTimeDisabled(item) && setSelectedTime(item)}
                                    disabled={isTimeDisabled(item)}
                                >
                                    {item}
                                </button>
                            )
                        )}

                    </div>


                </div>
            </div> */}
            <div className="p-4 mt-4 max-w-3xl mb-3 mx-auto bg-white-100 border rounded-xl shadow-md ">
                <h1 className="text-lg font-medium pb-4 text-blue-600">Information personnel<span className='text-orange-100'>*</span></h1>
                <div className='flex'>
                    <div className='flex'>
                        <label className="mx-4 font-medium pt-2">Adresse</label>
                        <input
                            type="text"
                            placeholder="Adresse"
                             value={address}
                             onChange={(e) => setAddress(e.target.value)}
                            className="w-full p-2 border rounded"
                            />
                    </div>

                    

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
                </div>
            </div>
            <div className="p-4 mt-4 max-w-3xl mb-3 mx-auto bg-white-900 border rounded-xl shadow-md ">
                <h1 className="text-lg font-medium pb-4 text-blue-600">Mode Payement</h1>
                <div className='pl-5'>
                    Payement à livrer
                </div>
            </div>
        </>
    );
};

export default CardHeures;