import React, { useEffect } from 'react'
import { useHooks } from '../hooks';
import ExpandedProduct from '../components/ExpandedProduct';

const Product = () => {
    const { productList, setProduct } = useHooks();

    console.log("productList", productList);

    const getProduct = async () => {
        try {
            const res = await fetch("https://fakestoreapi.com/products");
            if (res.status === 200 || res.status === 201) {
                const data = await res.json();
                setProduct(data);
            }
        } catch (err) {
            console.log(err);
        } finally {
            console.log("Go to Finally");

        }
    }

    useEffect(() => {
        getProduct()
    }, [])

    return (
        <div className='m-5'>
            <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4'>
                {
                    productList?.map((item, index) => {
                        return (
                            <ExpandedProduct
                                productItem={item}
                                index={index}
                            />
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Product
