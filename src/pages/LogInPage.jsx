import React from 'react'
import bg from '../assets/images/loginimg.png'
import vip from '../assets/images/vip.png'
import { NavLink, useNavigate } from 'react-router-dom'

export default function LogInPage() {
    const navigate = useNavigate()
    const login = ()=>{
        navigate('/dashboard')
    }
    return (
        <div className='h-screen w-full bg-[url(/src/assets/images/login.png)]  bg-no-repeat bg-cover '>
            <div className='flex items-center h-screen bg-[#4299E999]/60'>
                <div className='bg-white max-w-100 w-full mx-auto py-2 rounded-[10px] shadow-xl/30 shadow-blue-500'>
                <div className='flex justify-center'><div className='max-w-18 h-12'><img src={vip} alt="" /></div></div>
                <p className='text-center text-[#2D3748] mb-5'>Dashboard</p>
                <h1 className='text-[28px] text-[#2D3748] text-center mb-4'>Login to your Accaunt</h1>
                <form action="" className='px-10'>
                    <div className='flex flex-col mb-10 gap-5'>
                        <input type="text" placeholder='Email' className='py-2 pl-3 border border-[#E2E8F0] rounded-lg focus:outline-0' />
                        <input type="password" placeholder='Password' className='py-2 pl-3 border border-[#E2E8F0] rounded-lg focus:outline-0' />
                        <div className='flex border text-[#2D3748] justify-between py-2 pl-3 pr-4 border-[#E2E8F0] rounded-lg'>
                            <div className='flex items-center gap-1.5  '><input type="checkbox" className='w-4 h-4'/> <span>Remember me</span></div>
                            <a href="#">Forgot Password?</a>
                        </div>
                    <button onClick={login} type='submit' className=' cursor-pointer bg-linear-to-r from-[#34C1FF] via-[#4A90E2] to-[#8E54E9] rounded-xl text-white py-2.5'>Login</button>
                    <a href="#" className=' text-[#2D3748] text-center'>Don't have an accaunt? Sign up</a>
                    </div>
                </form>
            </div>
            </div>
        </div>
    )
}
