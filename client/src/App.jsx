import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
// import Home from "./pages/Home"
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Auth_Layout from "./Components/auth/Auth_Layout";
import Dashboard from "./pages/admin-view/Dashboard";
import Orders from "./pages/admin-view/Orders";
import Products from "./pages/admin-view/Products";
import Features from "./pages/admin-view/Features";
import Admin_Layout from "./Components/admin-view/Admin_Layout";
import Shop_Layout from "./Components/Shopping-view/Shop_Layout";
import Not_found from "./pages/Not_found";
import Home from "./pages/shopping-view/Home";
import Listing from "./pages/shopping-view/Listing";
import Checkout from "./pages/shopping-view/Checkout";
import Account from "./pages/shopping-view/Account";
import Check_Auth from "./Components/Common/Check_Auth";
import { ToastContainer } from 'react-toastify';
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { user_auth } from "./app/slices/Auth_Slice";

function App() {
  const {user,isAuthendicated,isLoading} = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(()=>{
    dispatch(user_auth());
  },[dispatch]);

  if(isLoading) return <div>Loading...</div>
  
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        {/* Authendication */}
        <Route path="/auth" element={
          <Check_Auth isAuthendicated={isAuthendicated} user={user}>
            <Auth_Layout />
          </Check_Auth>
        }>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>


        {/* Admin Route */}
        <Route path="/admin" element={
          <Check_Auth isAuthendicated={isAuthendicated} user={user}>
            <Admin_Layout />
          </Check_Auth>
        }>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="products" element={<Products />} />
          <Route path="features" element={<Features />} />
        </Route>
        {/* Shop Route */}
        <Route path="/shop" element={
          <Check_Auth isAuthendicated={isAuthendicated} user={user}>
            <Shop_Layout />
          </Check_Auth>
        }>
          <Route path="home" element={<Home />} />
          <Route path="listing" element={<Listing />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="account" element={<Account />} />
        </Route>
        {/* Not Found */}
        <Route path="*" element={<Not_found />} />
      </Routes>
    </>

  )
}

export default App
