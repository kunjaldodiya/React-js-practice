import { useProductStore } from "../store/useProductStore";

export const useHooks = () => {
    const productList = useProductStore((state) => state.product);
    const setProduct = useProductStore((state) => state.setProduct);

    return {
        productList,
        setProduct
    };
}