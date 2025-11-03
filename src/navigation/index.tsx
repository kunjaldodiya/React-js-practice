import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Product from '../screens/Product'
import Cart from '../screens/Cart'

const Navigation = () => {
    return (
        <div>
            <Routes>
                <Route path="/" element={<Product />} />
                <Route path="/cart/:id" element={<Cart />} />
            </Routes>
        </div>
    )
}

export default Navigation
