import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa";
import { toast } from 'react-toastify';
import { useDispatch } from "react-redux"
import { user_register } from '../../app/slices/Auth_Slice';
const intialValue = {
  username: '',
  email: '',
  password: '',
  conpass: '',
}

const Register = () => {
  const [formdata, setformdata] = useState(intialValue);
  const [showpass, setshowpass] = useState(false);
  const [showconpass, setshowconpass] = useState(false);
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
      const { username, email, password, conpass } = formdata;
      if (password === conpass) {
        const User = {
          username: username,
          email: email,
          password: password,
        }
        dispatch(user_register(User)).then((res) => {
          if (res?.payload?.success) {
            setformdata(intialValue);
            toast.success(res?.payload?.message);
            navigate('/auth/login');
          } else {
            toast.error(res?.payload?.message);
          }
        }).catch(() => {
          toast.error('Try again later')
        })
      }
      else {
        toast.error('Password Not Match')
      }
    } catch (error) {
      toast.error("Not Submitted");
    }
  }


  return (
    <div className=" w-full flex flex-col justify-center items-center">
      <h1 className="text-black text-[30px] font-medium py-5">Create new account</h1>
      <div className="relative flex flex-col justify-center items-center text-black w-[50%]">
        <form
          className="flex flex-col justify-center items-center text-black w-full gap-4"
          onSubmit={handlesubmit}
        >
          <div className="w-full h-auto">
            <label htmlFor="username" className="w-full font-medium">
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              value={formdata.username}
              className="border border-black p-3 w-full focus:bg-[#e7f1ff]"
              autoComplete='off'
              onChange={handlechange}
            />
          </div>
          <div className="w-full h-auto">
            <label htmlFor="email" className="w-full font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formdata.email}
              className="border border-black p-3 w-full focus:bg-[#e7f1ff]"
              autoComplete='off'
              onChange={handlechange}
            />
          </div>
          <div className="w-full h-auto">
            <label htmlFor="password" className="w-full font-medium">
              Password
            </label>
            <input
              id="password"
              name="password"
              type={showpass ? "text" : "password"}
              value={formdata.password}
              className="border border-black p-3 w-full focus:bg-[#e7f1ff]"
              autoComplete='off'
              onChange={handlechange}

            />
            <span
              className="absolute right-3 top-55 cursor-pointer"
              onClick={() => setshowpass(!showpass)}
            >
              {showpass ? <FaEyeSlash /> : <FaEye />}
            </span>
            {/* <div className='flex justify-end mt-1'>
              <h1 className='cursor-pointer hover:underline transition-colors duration-300'>Forgot Password </h1>
            </div> */}
          </div>
          <div className="w-full h-auto">
            <label htmlFor="conpass" className="w-full font-medium">
              Conform Password
            </label>
            <input
              id="conpass"
              name="conpass"
              type={showconpass ? "text" : "password"}
              value={formdata.conpass}
              className="border border-black p-3 w-full focus:bg-[#e7f1ff]"
              autoComplete='off'
              onChange={handlechange}
            />
            <span
              className="absolute right-3 top-78 cursor-pointer"
              onClick={() => setshowconpass(!showconpass)}
            >
              {showconpass ? <FaEyeSlash /> : <FaEye />}
            </span>
            {/* <div className='flex justify-end mt-1'>
              <h1 className='cursor-pointer hover:underline transition-colors duration-300'>Forgot Password </h1>
            </div> */}
          </div>
          <button
            type="submit"
            className="w-[90px] bg-black p-2 text-white rounded-lg hover:scale-105 duration-300 transform transition-all cursor-pointer mt-3"
          >
            Register
          </button>
        </form>
      </div>
      <div className="absolute flex justify-between bottom-5 text-sm gap-1">
        <p>Welcome back!</p><span className="cursor-pointer hover:underline text-[14px] font-semibold" onClick={() => navigate('/auth/login')} >Sign In</span>
      </div>

    </div>
  )
}

export default Register