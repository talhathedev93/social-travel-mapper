import React, { useState } from 'react';
import MapComponent from '../components/MapComponent';
import { calculateOptimalRouteAndTiming } from '../services/routeOptimizationService';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const [testResult, setTestResult] = useState(null);

  const handleTestOptimization = async () => {
    if (!currentUser) {
        alert("Lütfen önce oturum açın.");
        return;
    }
    setTestResult("Hesaplanıyor...");

    const mockPlaceIds = ['A123', 'B456', 'C789'];
    
    try {
        const result = await calculateOptimalRouteAndTiming(
            mockPlaceIds,
            currentUser.uid,
            "İstanbul Deneme Rotası",
            "Bu, ilk rota optimizasyon testi rotasıdır.",
            4
        );
        setTestResult(`Rota Başarıyla Oluşturuldu! ID: ${result.routeId}. Önerilen Ziyaret Zamanı: ${result.optimalVisitTime}`);
        console.log("Rota Optimasyon Sonucu:", result);
    } catch (error) {
        setTestResult(`Hata: ${error.message}`);
        console.error("Rota optimizasyonu hatası:", error);
    }
  };

  return (
    <div className="w-full h-full">
      <Navbar />
      
      <div className="bg-white p-4 mb-4 rounded-xl shadow-md flex justify-between items-center">
          <p className="font-semibold text-gray-700">Prompt 3 Test Alanı:</p>
          <div>
            <button
                onClick={handleTestOptimization}
                className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg mr-4 transition duration-150"
            >
                Optimal Rota Hesapla (Test)
            </button>
            <span className={`text-sm ${testResult && testResult.startsWith('Hata') ? 'text-red-500' : 'text-green-600'}`}>
                {testResult}
            </span>
          </div>
      </div>

      <MapComponent />
    </div>
  );
};

export default Dashboard;