import React, { useLayoutEffect, useState } from 'react'
import { productItem } from '../store/useProductStore'
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { useHooks } from '../hooks';

interface ProductProps {
    productItem: productItem;
    index: number
}
const ExpandedProduct = ({
    productItem,
    index
}: ProductProps) => {
    const navigate = useNavigate();
    const { productList, setProduct } = useHooks();
    const [liked, setLiked] = useState(false);
    const stored = localStorage.getItem("favorites");
    let favorites: number[] = stored ? JSON.parse(stored) : [];

    useLayoutEffect(() => {
        const stored = localStorage.getItem("favorites");
        const favorites: number[] = stored ? JSON.parse(stored) : [];
        setLiked(favorites.includes(productItem.id));
    }, [productItem])

    const addToFav = (e: any) => {
        e.stopPropagation();
        const stored = localStorage.getItem("favorites");
        let favorites: number[] = stored ? JSON.parse(stored) : [];

        if (favorites.includes(productItem.id)) {
            // remove from favorites
            favorites = favorites.filter((id) => id !== productItem.id);
            setLiked(false);
        } else {
            // add to favorites
            favorites.push(productItem.id);
            setLiked(true);
        }

        localStorage.setItem("favorites", JSON.stringify(favorites));
    }

    return (
        <div className='card' onClick={() => navigate(`cart/${productItem?.id}`)}>
            <div className='flex items-end justify-end'>
                <button
                    onClick={(e) => addToFav(e)}
                    className="
                      p-3
                      transition-transform duration-300
                      hover:scale-105
                    ">
                    {liked ?
                        <FaHeart color='red' />
                        :
                        <FaRegHeart />}
                </button>
            </div>
            <img
                src={productItem?.image}
                style={{ aspectRatio: 1 / .7, objectFit: "contain" }}
                className="
                    transition-transform duration-350
                    hover:scale-110
                "
            />

            <div className='my-1'>
                <h1 className='text-xl font-semibold line-clamp-1'>{productItem?.title}</h1>
                <h1 className='text font-normal line-clamp-2 my-1'>{productItem?.description}</h1>
                <h1 className='text-xl font-bold line-clamp-1 text-red-500 my-2'>${productItem?.price}</h1>
            </div>
        </div>
    )
}

export default ExpandedProduct
