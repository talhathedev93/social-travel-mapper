import { db } from './config';
import { collection, query, where, getDocs } from 'firebase/firestore';

export async function getListsByOwner(userId) {
  if (!userId) return [];
  try {
    const q = query(collection(db, "lists"), where("ownerId", "==", userId));
    const querySnapshot = await getDocs(q);
    
    const lists = [];
    querySnapshot.forEach((doc) => {
      lists.push({ listId: doc.id, ...doc.data() });
    });
    return lists;
  } catch (error) {
    console.error("Listeler getirilirken hata oluştu:", error);
    return [];
  }
}

export async function getRoutesByOwner(userId) {
  if (!userId) return [];
  try {
    const q = query(collection(db, "routes"), where("ownerId", "==", userId));
    const querySnapshot = await getDocs(q);
    
    const routes = [];
    querySnapshot.forEach((doc) => {
      routes.push({ routeId: doc.id, ...doc.data() });
    });
    return routes;
  } catch (error) {
    console.error("Rotalar getirilirken hata oluştu:", error);
    return [];
  }
}