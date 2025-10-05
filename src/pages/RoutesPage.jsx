import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getRoutesByOwner } from '../firebase/firestore';
import Navbar from '../components/Navbar';

const RoutesPage = () => {
    const { currentUser } = useAuth();
    const [routes, setRoutes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (currentUser) {
            getRoutesByOwner(currentUser.uid)
                .then(userRoutes => {
                    setRoutes(userRoutes);
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Rotalar çekilemedi:", err);
                    setLoading(false);
                });
        }
    }, [currentUser]);

    if (loading) {
        return <div className="text-center p-8">Rotalar Yükleniyor...</div>;
    }

    const RouteCard = ({ route }) => (
        <div className="bg-white p-6 rounded-xl shadow-lg border-l-8 border-purple-500">
            <h3 className="text-xl font-bold text-gray-800 mb-2">{route.title}</h3>
            <p className="text-sm text-gray-600 mb-3">{route.description}</p>
            
            <div className="flex items-center justify-between mt-4">
                <div className="text-xs font-semibold uppercase tracking-wider bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                    🗓 {route.optimalVisitTime}
                </div>
                <div className="text-sm text-gray-500">
                    {route.placeIds.length} Durak | {route.durationInDays} Gün
                </div>
            </div>

            <button
                onClick={() => alert(`Rota Detayları Gösterilecek: ${route.title}`)}
                className="w-full mt-4 bg-purple-500 hover:bg-purple-600 text-white py-2 rounded-lg text-sm font-medium transition"
            >
                Rotayı Haritada Gör
            </button>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto">
            <Navbar />
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Rotalarım</h1>
            
            {routes.length === 0 ? (
                <div className="text-center p-10 bg-white rounded-xl shadow-inner text-gray-500">
                    <p>Henüz kayıtlı bir rotanız yok. Bir liste oluşturup rotaya çevirin!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {routes.map(route => (
                        <RouteCard key={route.routeId} route={route} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default RoutesPage;