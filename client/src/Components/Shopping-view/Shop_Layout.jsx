import React from 'react'
import { Outlet } from 'react-router-dom'
import Shop_Headers from './Shop_Headers'

const Shop_Layout = () => {
    return (
        <div className='flex flex-col bg-white overflow-hidden'>
            <Shop_Headers />
            <main className='flex flex-col w-full '>
                <Outlet />
            </main>
        </div>
    )
}

export default Shop_Layout