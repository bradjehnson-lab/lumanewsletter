import { doc, collection, updateDoc, deleteDoc, setDoc, getDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';
import Date from '../utils/Date';

const COLLECTION = 'luma_newsletter';

async function getEmail(id) {
    return new Promise(async (resolve, reject) => {
        try { 
            const docRef = doc(db, COLLECTION, id);
            const querySnapshot = await getDoc(docRef);
            resolve(querySnapshot.data());
        } catch (error) {
            reject(error);
        }
    });
}

// Prevents the same email signing up twice for the same event.
async function emailExists(email) {
    return new Promise(async (resolve, reject) => {
        try {
            const collectionRef = collection(db, COLLECTION);
            const q = query(collectionRef, where('email', '==', email.toLowerCase().trim()));
            const querySnapshot = await getDocs(q);
            resolve(!querySnapshot.empty);
        } catch (error) {
            reject(error);
        }
    });
}

async function update(id, item) {
    return new Promise(async (resolve, reject) => {
        try {
            const docRef = doc(db, COLLECTION, id);
            const result = await updateDoc(docRef, item);
            resolve(result);
        } catch (error) {
            reject(error);
        }
    });
}

// item: { email, phone, dialCode, country, countryFlag }
async function create(item) {
    return new Promise(async (resolve, reject) => {
        try {
            if (!item?.email) {
                reject(new Error('Email is required'));
                return;
            }

            const email = item.email.toLowerCase().trim();
            const alreadyIn = await emailExists(email);

            if (alreadyIn) {
                reject(new Error('This email is already subscribed to updates for this event.'));
                return;
            }

            const collectionRef = collection(db, COLLECTION);
            const docRef = doc(collectionRef);
            const id = docRef.id;

            const payload = {
                id,
                email,
                phone: item.phone || '',
                dialCode: item.dialCode || '',
                country: item.country || '',
                countryFlag: item.countryFlag || '',
                notified: false,
                raffleNumber: item.raffleNumber || '',
                dateCreated: new Date().toJSON()
            };

            await setDoc(docRef, payload);
            resolve(payload);
        } catch (error) {
            reject(error);
        }
    });
}

async function getAll() {
    return new Promise(async (resolve, reject) => {
        try {
            const collectionRef = collection(db, COLLECTION);
            const querySnapshot = await getDocs(collectionRef);

            let list = [];
            querySnapshot.forEach((doc) => {
                list.push(doc.data());
            });
            resolve(list);
        } catch (error) {
            reject(error);
        }
    });
}

async function deleteItem(id) {
    return new Promise(async (resolve, reject) => {
        try {
            const docRef = doc(db, COLLECTION, id);
            await deleteDoc(docRef);
            resolve(true);
        } catch (error) {
            reject(error);
        }
    });
}

export { getEmail, emailExists, update, create, getAll, deleteItem };