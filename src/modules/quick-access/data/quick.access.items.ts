import { QuickAccessItem } from "@/modules/quick-access/types/quick.access.type";


export const QUICK_ACCESS_ITEMS: QuickAccessItem[] = [
    {
        title: "crop list",
        description: "View and manage your list of crops. Add, edit, or remove crops as needed to keep your monitoring up to date.",
        imageUrl: "https://plus.unsplash.com/premium_photo-1664117187580-c48528437e04?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        link: "/crop-list",
    },

    {
        title: "crop add",
        description: "Easily add new crops to your farm's monitoring system. Input essential details to start tracking growth and health.",
        imageUrl: "https://images.unsplash.com/photo-1719854800723-88a04a59f724?q=80&w=1674&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        link: "/crop-add",
    }
];