import { db } from '../firebase/config';
import { collection, doc, getDoc, addDoc } from 'firebase/firestore';

const SEASONAL_SUITABILITY = {
  'beach': 'Yaz',
  'ski_resort': 'Kış',
  'museum': 'Her Mevsim',
  'landmark': 'İlkbahar/Sonbahar',
  'restaurant': 'Her Mevsim',
  'park': 'İlkbahar/Yaz',
};

const CROWD_DATA_SIM = {
  A: 'Yüksek',
  B: 'Orta',
  C: 'Düşük',
  D: 'Orta',
};

export async function calculateOptimalRouteAndTiming(
    placeIds, 
    ownerId, 
    title, 
    description, 
    durationInDays = 3
) {
  if (placeIds.length === 0) {
    throw new Error("Optimal rota hesaplamak için en az bir yer ID'si gereklidir.");
  }
  
  const suitableSeasons = [];
  let totalCrowdLevel = 0;
  
  for (const placeId of placeIds) {
    const placeRef = doc(db, "places", placeId);
    const placeSnap = await getDoc(placeRef);
    
    if (!placeSnap.exists()) {
      console.warn(`Uyarı: ${placeId} ID'li yer bulunamadı.`);
      continue;
    }
    
    const placeData = placeSnap.data();
    
    const crowdLevel = CROWD_DATA_SIM[placeId.charAt(0)] || 'Orta';
    if (crowdLevel === 'Yüksek') totalCrowdLevel += 3;
    else if (crowdLevel === 'Orta') totalCrowdLevel += 2;
    else totalCrowdLevel += 1;
    
    const placeType = placeData.type.toLowerCase();
    const season = SEASONAL_SUITABILITY[placeType] || 'Her Mevsim';
    suitableSeasons.push(season);
  }
  
  const avgCrowdLevel = totalCrowdLevel / placeIds.length;
  
  let optimalVisitTime = "Tüm Mevsimler Uygun";
  
  if (suitableSeasons.includes('Yaz') && suitableSeasons.includes('Kış')) {
      optimalVisitTime = "İlkbahar veya Sonbahar (Geçiş Mevsimleri)";
  } else if (suitableSeasons.includes('Yaz')) {
      optimalVisitTime = "Yaz Başlangıcı (Daha az kalabalık için)";
  } else if (avgCrowdLevel > 2.5) {
      optimalVisitTime = "Sezon Dışı (Yoğunluktan Kaçınmak İçin)";
  } else {
      optimalVisitTime = "Mevsimleri Kapsar";
  }

  const routeDescription = `Rotanız, ${placeIds.length} yer arasında basit bir mesafe metriğiyle hesaplanmıştır. Toplam ${durationInDays} günlük gezi planı önerilir.`;
  
  const newRoute = {
    ownerId: ownerId,
    title: title,
    description: description,
    placeIds: placeIds,
    durationInDays: durationInDays,
    isPublic: false,
    tags: ['Simülasyon', 'Simülasyon-Tag'],
    optimalVisitTime: optimalVisitTime,
    createdAt: new Date(),
  };

  const routeRef = await addDoc(collection(db, "routes"), newRoute);

  return { ...newRoute, routeId: routeRef.id };
}