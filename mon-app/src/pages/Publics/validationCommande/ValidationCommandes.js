import React, { useEffect, useState } from 'react';
import CardHeures from './CardHeures';
import CardSurPlace from './CardSurPlace';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { Bounce, ToastContainer, toast } from 'react-toastify';


const ValidationCommandes = () => {

    const listeTime = ["9h-10h", "10h-11h", "11h-12h", "12h-12h30", "14h-15h", "15h-16h", "16h-17h", "17h-17h30"];
    const [selectedLivraison, setSelectedLivraison] = useState("livré à domicile")
    const [selectedDate, setSelectedDate] = useState("aujourdhui")
    const [selectedTime, setSelectedTime] = useState(null);

    const [currentTime, setCurrentTime] = useState(new Date());

    const tot = useSelector(state => state.tot.tot)

    const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [paymentMode, setPaymentMode] = useState("payement après livraison ");

    const getCartItems = useSelector(state => state.cart.cartItems);
    localStorage.setItem('cartItems', JSON.stringify(getCartItems));

    const [cartItemsArray, setCartItemmsArray] = useState([]);
    useEffect(() => {
        setCartItemmsArray(Object.entries(getCartItems).map(([key, value]) => {
            return { key: parseInt(key), value }
        }));
    }, [getCartItems]);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000 * 60); // Update every minute
        return () => clearInterval(timer);
    }, []);

    const isTimeDisabled = (time) => {
        if (selectedDate === 'demain') return false
        const [start, end] = time.split('-').map(t => t.replace('h', ':'));
        const [startHour, startMinute] = start.split(':').map(Number);
        const [endHour, endMinute] = end.split(':').map(Number);

        const now = currentTime;
        const startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), startHour, startMinute);
        const endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), endHour, endMinute);

        return now > endDate

    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {

            const response = await cartItemsArray.map(item => ( item.value !== 0 ?
                axios.post('http://localhost:2000/addCommandLivre', { idclient: localStorage.getItem("idclient"), idproduct: item.key, quantiteP: item.value, type: selectedLivraison, address: address, dateLivraison: selectedDate, heureLivraison: selectedTime, modePayement: paymentMode }) :
                console.log("")
            ))

            if (response) {
                // toast('Commande avec succes', {
                //     position: 'top-right',
                //     autoClose: 2000,
                //     hideProgressBar: false,
                //     closeOnClick: false,
                //     type: 'success',
                //     pauseOnHover: true,
                //     draggable: true,
                //     progress: undefined,
                //     theme: 'dark',
                //     transition: Bounce
                // })
                alert('commandé avec succes');
                localStorage.removeItem("cartItems")
                setTimeout(() => {
                    window.location.href = '/produit';
                }, 1000);
            } else {
                console.log('Erreur');
            }
            console.log('Tout est pret !');

        } catch (error) {
            console.error("There was an error!", error);
        }
    };


    return (
        <>
        <ToastContainer/>
            <div className='container mt-4'>
                <div className='flex justify-center'>
                    <div className=''>
                        <div className=''>
                            {selectedLivraison === "livré à domicile" ?
                                (
                                    <CardHeures
                                        selectedDate={selectedDate}
                                        setSelectedDate={setSelectedDate}
                                        listeTime={listeTime}
                                        setSelectedTime={setSelectedTime}
                                        selectedTime={selectedTime}
                                        isTimeDisabled={isTimeDisabled}

                                        address={address}
                                        setAddress={setAddress}
                                        phone={phone}
                                        setPhone={setPhone}
                                    />
                                ) : (
                                    <CardSurPlace

                                        email={email}
                                        setEmail={setEmail}

                                        phone={phone}
                                        setPhone={setPhone}

                                    />
                                )
                            }
                        </div>

                    </div>
                    <div className=''>
                        <div className=" mt-4 ml-3 pt-1 bg-white-200 border rounded-xl shadow-md order-2" >
                            <div className="px-4 py-6 sm:px-6">
                                <div className="flex justify-between text-base font-medium text-gray-900">
                                    <p>Sous-total</p>
                                    <p>{tot} Ar</p>
                                </div>
                                <p className="mt-0.5 text-sm text-gray-500">...................................................................................................................</p>
                                <div className="mt-6">
                                    <button
                                        onClick={handleSubmit}
                                        className="flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-indigo-700"
                                    >
                                        Valider commande
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ValidationCommandes;