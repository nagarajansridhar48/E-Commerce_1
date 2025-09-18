import React from 'react'
import Admin_Sidebar from './Admin_Sidebar'
import Admin_Headers from './Admin_Headers'
import { Outlet } from 'react-router-dom'


const Admin_Layout = () => {
  return (
    <div className='w-full flex min-h-screen'>
      <Admin_Sidebar />
      <div className='flex flex-1 flex-col h-screen'>
        <Admin_Headers />
        <main className='flex-1 flex bg-gray-400 p-4 md:p-6'>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Admin_Layout