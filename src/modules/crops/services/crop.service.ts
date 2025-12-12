import { db } from "@/config/firebase.config";
import { addDoc, arrayUnion, collection, doc, getDoc, getDocs, serverTimestamp, updateDoc } from "firebase/firestore";
import { Crop } from "@/modules/crops/types/crop.type";
import { firebaseRequest } from "@/utils/firebase.request";

const cropsCollection = collection(db, "crops");

export const CropService = {
    addCrop: async(crop: Crop) => {
        return firebaseRequest(
            addDoc(cropsCollection, {
                name: crop.name,
                thumbnail: crop.thumbnail,
                description: crop.description,
                created_at: serverTimestamp(),
                images: [] // Initialize with an empty array
            })
        )
    },

    getCrops: async(): Promise<Crop[]> => {
        return firebaseRequest(
            getDocs(cropsCollection).then(snapshot =>
                snapshot.docs.map(doc => {
                    const data = doc.data() as Crop;
                    return {
                        id: doc.id,
                        ...data,
                        created_at: data.created_at ? (data.created_at as any).toDate() : null,
                    };
                })
            )
        );
    },

    getCropById: async(id: string): Promise<Crop | null> => {
        const docRef = doc(db, "crops", id);
        return firebaseRequest(
            getDoc(docRef).then(snapshot => {
                if(!snapshot.exists()) return null;
                const data = snapshot.data() as Crop;
                return {
                    id: snapshot.id,
                    ...data,
                    created_at: data.created_at ? (data.created_at as any).toDate() : null,
                }
            })
        );
    },

    updateCropImages: async(id: string, base64: string): Promise<void> => {
        const docRef = doc(db, "crops", id);
        return firebaseRequest(
            updateDoc(docRef, {
                images: arrayUnion(base64)
            })
        );
    },
};