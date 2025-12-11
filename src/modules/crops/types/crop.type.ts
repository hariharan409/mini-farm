

export interface Crop {
    id?: string;
    name: string;
    description: string;
    thumbnail: string;
    created_at?: Date | string | null;
    images?: string[];
}