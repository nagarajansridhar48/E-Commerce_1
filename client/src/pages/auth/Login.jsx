import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa";
import { useDispatch } from 'react-redux';
import { user_login } from '../../app/slices/Auth_Slice';
import { toast } from 'react-toastify';

const intialValue = {
  email: '',
  password: '',
}

const Login = () => {
  const [formdata, setformdata] = useState(intialValue);
  const [showpass, setshowpass] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handlechange = (e) => {
    try {
      const { name, value } = e.target;
      setformdata((prev) => ({
        ...prev,
        [name]: value,
      }));
    } catch (error) {
      toast.error("Not Changed");
    }
  };

  const handlesubmit = (e) => {
    e.preventDefault();
    try {
      dispatch(user_login(formdata)).then((res) => {
        if (res?.payload?.success) {
          toast.success(res?.payload?.message);
        } else {
          toast.error(res?.payload?.message);
        }
      })
    } catch (error) {
      toast.error("Not Submitted");
    }
  }
  return (
    <div className=" w-full flex flex-col justify-center items-center">
      <h1 className="text-black text-[30px] font-medium py-5">Login</h1>
      <div className="relative flex flex-col justify-center items-center text-black w-[50%]">
        <form
          className="flex flex-col justify-center items-center text-black w-full gap-5"
          onSubmit={handlesubmit}
        >
          <div className="w-full h-auto">
            <label htmlFor="username" className="w-full font-medium">
              Email
            </label>
            <input
              id="username"
              name="email"
              type="email"
              value={formdata.email}
              className="border border-black p-3 w-full"
              autoComplete='off'
              onChange={handlechange}
            />
          </div>
          <div className="w-full h-auto relative">
            <label htmlFor="password" className="w-full font-medium">
              Password
            </label>
            <input
              id="password"
              name="password"
              type={showpass ? 'text' : 'password'}
              value={formdata.password}
              className="border border-black p-3 w-full"
              autoComplete="off"
              onChange={handlechange}
            />
            <span
              className="absolute right-3 top-12 -translate-y-1/2 cursor-pointer"
              onClick={() => setshowpass(!showpass)}
            >
              {showpass ? <FaEyeSlash /> : <FaEye />}
            </span>

            <div className="flex justify-end mt-1">
              <h1 className="cursor-pointer hover:underline transition-colors duration-300">
                Forgot Password
              </h1>
            </div>
          </div>
          <button
            type="submit"
            className="w-[90px] bg-black p-2 text-white rounded-lg hover:scale-105 duration-300 transform transition-all cursor-pointer mt-4"
          >
            Login
          </button>
        </form>
      </div>
      <div className="absolute flex justify-between bottom-10 text-sm gap-1">
        <p>Don’t have an account?</p><span className="cursor-pointer hover:underline  text-[14px] font-semibold" onClick={() => navigate('/auth/register')}>Sign up</span>
      </div>

    </div>
  )
}

export default Login