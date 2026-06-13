import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage, isFirebaseConfigured } from './config';
import { burgers as defaultBurgers } from '../data/burgers';

export async function fetchBurgersFromFirestore() {
  if (!db) return null;

  const snap = await getDocs(collection(db, 'burgers'));
  if (snap.empty) return null;

  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export async function seedBurgersIfEmpty() {
  if (!db) return;

  const snap = await getDocs(collection(db, 'burgers'));
  if (!snap.empty) return;

  for (let i = 0; i < defaultBurgers.length; i++) {
    const burger = defaultBurgers[i];
    await setDoc(doc(db, 'burgers', burger.id), {
      ...burger,
      order: i,
      updatedAt: serverTimestamp(),
    });
  }
}

export async function saveBurger(burger) {
  if (!db) throw new Error('Firebase не налаштовано');
  const { id, ...data } = burger;
  await setDoc(doc(db, 'burgers', id), {
    ...data,
    updatedAt: serverTimestamp(),
  }, { merge: true });
}

export async function deleteBurger(id) {
  if (!db) throw new Error('Firebase не налаштовано');
  await deleteDoc(doc(db, 'burgers', id));
}

export async function uploadBurgerImage(file, burgerId) {
  if (!storage) throw new Error('Firebase Storage не налаштовано');

  const ext = file.name.split('.').pop() || 'jpg';
  const path = `burgers/${burgerId}-${Date.now()}.${ext}`;
  const storageRef = ref(storage, path);

  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}

export const createOrder = async (orderData) => {
  try {
    const ordersRef = collection(db, 'orders');
    const docRef = await addDoc(ordersRef, {
      ...orderData,
      status: 'pending',                 
      createdAt: new Date().toISOString()  
    });

    const prettyId = docRef.id.slice(-6).toUpperCase();

    await updateDoc(doc(db, 'orders', docRef.id), {
      prettyId: prettyId
    });

    return prettyId;
  } catch (error) {
    console.error("Помилка під час збереження замовлення:", error);
    throw error;
  }
}

export async function fetchOrders() {
  if (!db) return [];

  const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    createdAt: d.data().createdAt?.toDate?.()?.toISOString() || null,
  }));
}

export async function updateOrderStatus(orderId, status) {
  if (!db) throw new Error('Firebase не налаштовано');
  await updateDoc(doc(db, 'orders', orderId), {
    status,
    updatedAt: serverTimestamp(),
  });
}

export async function checkAdminInFirestore(email) {
  if (!db || !email) return false;
  const snap = await getDoc(doc(db, 'admins', email.toLowerCase()));
  return snap.exists();
}


export { isFirebaseConfigured };
