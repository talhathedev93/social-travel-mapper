import React, { useState, useMemo, useCallback } from 'react';
import { GoogleMap, useLoadScript, Marker, StandaloneSearchBox } from '@react-google-maps/api';
import { db } from '../firebase/config';
import { collection, addDoc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';

const libraries = ["places"];

const MapComponent = () => {
  const { currentUser } = useAuth();
  const [places, setPlaces] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  
  const center = useMemo(() => ({ lat: 51.509865, lng: -0.118092 }), []);
  
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });

  const [searchBox, setSearchBox] = useState(null);
  const onLoad = useCallback((ref) => {
    setSearchBox(ref);
  }, []);

  const onPlacesChanged = () => {
    if (searchBox && searchBox.getPlaces().length > 0) {
      const place = searchBox.getPlaces()[0];
      const location = {
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
      };
      
      setSelectedPlace({
        name: place.name,
        address: place.formatted_address,
        latitude: location.lat,
        longitude: location.lng,
        googleMapsId: place.place_id,
        type: place.types[0] || 'Diğer',
      });
    }
  };

  const handleQuickSave = async () => {
    if (!selectedPlace || !currentUser) return;

    try {
      const docRef = await addDoc(collection(db, "places"), {
        ...selectedPlace,
        ownerId: currentUser.uid,
      });

      alert(`${selectedPlace.name} haritana kaydedildi!`);
      
      setPlaces(prev => [...prev, { id: docRef.id, ...selectedPlace }]);
      
      setSelectedPlace(null);
    } catch (e) {
      console.error("Yeri kaydederken hata oluştu: ", e);
      alert("Yer kaydedilemedi. Konsolu kontrol edin.");
    }
  };
  
  if (loadError) return <div>Harita yüklenemedi. Lütfen API anahtarınızı kontrol edin.</div>;
  if (!isLoaded) return <div>Yükleniyor...</div>;

  return (
    <div className="relative h-[80vh] w-full">
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10 w-11/12 max-w-lg">
        <StandaloneSearchBox
          onLoad={onLoad}
          onPlacesChanged={onPlacesChanged}
        >
          <input
            type="text"
            placeholder="Yer Ara (Restoran, Müze, Şehir...)"
            className="w-full p-3 border border-gray-300 rounded-xl shadow-2xl focus:ring-indigo-500 focus:border-indigo-500"
          />
        </StandaloneSearchBox>
      </div>

      <GoogleMap
        mapContainerStyle={{ height: '100%', width: '100%' }}
        center={center}
        zoom={10}
        options={{ disableDefaultUI: true, zoomControl: true }}
      >
        {places.map((place, index) => (
          <Marker
            key={index}
            position={{ lat: place.latitude, lng: place.longitude }}
            title={place.name}
            onClick={() => alert(`Yer Detayları Modal'ı burada açılacak: ${place.name}`)}
          />
        ))}

        {selectedPlace && (
          <Marker
            position={{ lat: selectedPlace.latitude, lng: selectedPlace.longitude }}
            icon={{
              url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png",
              scaledSize: new window.google.maps.Size(40, 40)
            }}
          />
        )}
      </GoogleMap>

      {selectedPlace && (
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10">
          <button
            onClick={handleQuickSave}
            className="bg-green-600 hover:bg-green-700 text-white font-extrabold text-lg py-4 px-8 rounded-full shadow-2xl transition duration-300 transform hover:scale-105"
          >
            📍 Haritana Kaydet: {selectedPlace.name.substring(0, 20)}...
          </button>
        </div>
      )}
    </div>
  );
};

export default MapComponent;