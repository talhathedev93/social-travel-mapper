import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getListsByOwner } from '../firebase/firestore';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const ListsPage = () => {
    const { currentUser } = useAuth();
    const [lists, setLists] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (currentUser) {
            getListsByOwner(currentUser.uid)
                .then(userLists => {
                    setLists(userLists);
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Listeler çekilemedi:", err);
                    setLoading(false);
                });
        }
    }, [currentUser]);

    if (loading) {
        return <div className="text-center p-8">Listeler Yükleniyor...</div>;
    }

    const ListCard = ({ list }) => (
        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-200 border-t-4 border-indigo-500">
            <h3 className="text-xl font-bold text-gray-800 truncate mb-2">{list.title}</h3>
            <p className="text-sm text-gray-500">{list.placeIds ? list.placeIds.length : 0} Kayıtlı Yer</p>
            
            <div className="mt-4 space-y-2">
                <Link 
                    to={`/lists/${list.listId}`} 
                    className="block w-full text-center bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-lg text-sm font-medium transition"
                >
                    Listeyi Yönet
                </Link>
                <button
                    onClick={() => alert(`Rota oluşturma fonksiyonu list ID: ${list.listId} ile tetiklenecek!`)}
                    className="block w-full text-center border border-indigo-500 text-indigo-500 hover:bg-indigo-50 py-2 rounded-lg text-sm font-medium transition"
                >
                    Rotaya Çevir (Prompt 3)
                </button>
            </div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto">
            <Navbar />
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">Listelerim</h1>
                <button 
                    onClick={() => alert("Yeni Liste Oluşturma Modalı burada açılacak.")}
                    className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md"
                >
                    + Yeni Liste
                </button>
            </div>
            
            {lists.length === 0 ? (
                <div className="text-center p-10 bg-white rounded-xl shadow-inner text-gray-500">
                    <p>Henüz kayıtlı bir listeniz yok. Hemen bir tane oluşturun!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {lists.map(list => (
                        <ListCard key={list.listId} list={list} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ListsPage;