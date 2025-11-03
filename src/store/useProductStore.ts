import { create } from "zustand"

export interface productItem {
    id: number
    title: string
    price: number
    description: string
    category: string
    image: string
    rating: Rating
}

export interface Rating {
    rate: number
    count: number
}

interface ProductState {
    product: productItem[] | null
    setProduct: (product: productItem[]) => void;
}

export const useProductStore = create<ProductState>((set) => ({
    product: [],
    setProduct: (product) => set({ product }),
}))

