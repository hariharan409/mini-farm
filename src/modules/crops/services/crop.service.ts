import { db } from "@/config/firebase.config";
import { addDoc, arrayUnion, collection, doc, getDoc, getDocs, serverTimestamp, updateDoc } from "firebase/firestore";
import { Crop } from "@/modules/crops/types/crop.type";

const cropsCollection = collection(db, "crops");

export const CropService = {
    addCrop: async(crop: Crop) => {
        return await addDoc(cropsCollection, {
            name: crop.name,
            thumbnail: crop.thumbnail,
            description: crop.description,
            created_at: serverTimestamp(),
            images: [] // Initialize with an empty array
        });
    },

    getCrops: async(): Promise<Crop[]> => {
        const snapshot = await getDocs(cropsCollection);
        return snapshot.docs.map(doc => ({ 
            id: doc.id, 
            ...doc.data() as Crop,
            created_at: doc.data().created_at ? (doc.data().created_at as any).toDate() : null,
        }));
    },

    getCropById: async(id: string): Promise<Crop | null> => {
        const docRef = doc(db, "crops", id);
        const snapshot = await getDoc(docRef);

        if(!snapshot.exists()) return null;

        return {
            id: snapshot.id,
            ...snapshot.data() as Crop,
            created_at: snapshot.data().created_at ? (snapshot.data().created_at as any).toDate() : null,
        };
    },

    updateCropImages: async(id: string, base64: string): Promise<void> => {
        const docRef = doc(db, "crops", id);
        return await updateDoc(docRef, {
            images: arrayUnion(base64)
        });
    },
};