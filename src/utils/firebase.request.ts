import { hideGlobalLoader, showGlobalLoader } from "@/store/slices/global.loader.slice";
import { store } from "@/store/store";


export const firebaseRequest = async <T>(promise: Promise<T>): Promise<T> => {
    store.dispatch(showGlobalLoader());
    try {
        const result = await promise;
        return result;
    } finally {
        store.dispatch(hideGlobalLoader());
    }
};