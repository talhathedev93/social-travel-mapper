import React from 'react';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
    const { googleSignIn } = useAuth();

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Social Travel Mapper</h1>
            <p className="text-lg text-gray-600 mb-8 text-center max-w-lg">
                Gezdiğin yerleri haritada işaretle, seyahatlerini paylaş ve yeni maceralar keşfet.
            </p>
            
            <button
                onClick={googleSignIn}
                className="bg-blue-500 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:bg-blue-600 transition duration-300"
            >
                Google ile Giriş Yap
            </button>
        </div>
    );
};

export default LandingPage;