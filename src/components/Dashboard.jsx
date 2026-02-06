import React from 'react'
import human1 from '../assets/images/human1.svg'
import human2 from '../assets/images/human2.svg'
import human3 from '../assets/images/human3.svg'
import human4 from '../assets/images/human4.svg'
import human5 from '../assets/images/human5.svg'
import img2 from '../assets/images/key.svg'
import img3 from '../assets/images/square.svg'
import img4 from '../assets/images/user.svg'
import img5 from '../assets/images/wallet.svg'
import img6 from '../assets/images/shape.svg'
import img7 from '../assets/images/message.svg'
import dash from '../assets/images/dashboard.svg'
import g1 from '../assets/images/Group1.svg'
import g2 from '../assets/images/Group2.svg'
import g3 from '../assets/images/Group3.svg'
import hlogo from '../assets/images/hlogo.svg'
import act from '../assets/images/active.svg'
import inact from '../assets/images/inactive.svg'
import { NavLink, useNavigate } from 'react-router-dom'
import { LuLogOut } from 'react-icons/lu'
import { CiSearch } from 'react-icons/ci'
import { FaAngleLeft, FaAngleRight, FaArrowDown, FaArrowUp, FaChevronDown } from 'react-icons/fa'

const customer = [
  {
    name: 'Jane Cooper',
    comp: 'Microsoft',
    phn: '(225) 555-0118',
    email: 'jane@microsoft.com',
    coun: 'United States',
    img: act,
  },
  {
    name: 'Floyd Miles',
    comp: 'Yahoo',
    phn: '(205) 555-0100',
    email: 'floyd@yahoo.com',
    coun: 'Kiribati',
    img: inact,
  },
  {
    name: 'Ronald Richards',
    comp: 'Adobe',
    phn: '(302) 555-0107',
    email: 'ronald@adobe.com',
    coun: 'Israel',
    img: inact,
  },
  {
    name: 'Marvin McKinney',
    comp: 'Tesla',
    phn: '(252) 555-0126',
    email: 'marvin@tesla.com',
    coun: 'Iran',
    img: act,
  },
  {
    name: 'Jerome Bell',
    comp: 'Google',
    phn: '(629) 555-0129',
    email: 'jerome@google.com',
    coun: 'Réunion',
    img: act,
  },
  {
    name: 'Kathryn Murphy',
    comp: 'Microsoft',
    phn: '(406) 555-0120',
    email: 'kathryn@microsoft.com',
    coun: 'Curaçao',
    img: act,
  },
  {
    name: 'Jacob Jones',
    comp: 'Yahoo',
    phn: '(208) 555-0112',
    email: 'jacob@yahoo.com',
    coun: 'Brazil',
    img: act,
  },
  {
    name: 'Jane Cooper',
    comp: 'Microsoft',
    phn: '(225) 555-0118',
    email: 'jane@microsoft.com',
    coun: 'United States',
    img: inact,
  },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const LogOut = () => {
    navigate('/')
  }
  return (
    <div className='flex bg-[#F5F8FE] justify-between'>
      <div className='bg-white max-w-68 w-full h-screen sticky top-0 right-0 shadow-xl'>
        <div className='flex flex-col justify-between h-screen'>
          <div>
            <div className='py-5 px-7 flex'>
              <img src={dash} alt="" />
              <a href='#' className=' font-semibold text-[26px]'>Dashboard</a><span className='txet-[10px] text-gray-500 font-medium mt-3'>v.01</span>
            </div>
            <div className='flex flex-col gap-1'>
              <button className='text-[#9197B3] px-8 flex gap-1 py-2.75 hover:pl-9 hover:transition-[.3s_ease-in-out] cursor-pointer items-center'><img src={img2} alt="" />Dashboard</button>
              <button className='text-[#9197B3] px-8 flex gap-1 py-2.75 hover:pl-9 hover:transition-[.3s_ease-in-out] cursor-pointer items-center'><img src={img3} alt="" />Product</button>
              <button className='text-[#9197B3] px-8 flex gap-1 py-2.75 hover:pl-9 hover:transition-[.3s_ease-in-out] cursor-pointer items-center'><img src={img4} alt="" />Customers</button>
              <button className='text-[#9197B3] px-8 flex gap-1 py-2.75 hover:pl-9 hover:transition-[.3s_ease-in-out] cursor-pointer items-center'><img src={img5} alt="" />Income</button>
              <button className='text-[#9197B3] px-8 flex gap-1 py-2.75 hover:pl-9 hover:transition-[.3s_ease-in-out] cursor-pointer items-center'><img src={img6} alt="" />Promote</button>
              <button className='text-[#9197B3] px-8 flex gap-1 py-2.75 hover:pl-9 hover:transition-[.3s_ease-in-out] cursor-pointer items-center'><img src={img7} alt="" />Help</button>
            </div>
          </div>
          <div className='flex flex-col items-start py-3'>
            <div className='flex items-center text-[#757575] justify-between w-full px-8 mb-4'>
              <div className='flex'>
                <img src={hlogo} alt="" />
                <div>
                  <h1 className='font-medium text-black'>Evano</h1>
                  <p className='text-[12px]'>Project Manager</p>
                </div>
              </div>
              <FaChevronDown />
            </div>
            <button onClick={LogOut} className='hover:text-red-600 hover:pl-9 hover:transition-[.3s_ease-in-out] px-8 flex gap-1 cursor-pointer items-center text-[20px]'><LuLogOut />Logout</button>
          </div>
        </div>
      </div>

      <div className='max-w-242 w-full mt-5.5 mx-auto'>
        <div className='flex justify-between'>
          <h1 className='text-[24px] font-medium '>Hello Evano 👋🏼,</h1>
          <div className='bg-white flex items-center rounded-xl py-1.75 px-2 '><div className='text-[gray] text-[25px]'><CiSearch /></div><input type="text" placeholder='Search' className='focus:outline-0' /></div>
        </div>
        <div className='flex items-center bg-white py-5 px-10 rounded-[30px] justify-between mt-8 shadox-xl'>
          <div className='flex gap-5 items-center border-r border-[#F0F0F0] pr-10'>
            <div><img src={g1} alt="" /></div>
            <div>
              <span className='text-[#ACACAC]'>Total Customers</span>
              <h1 className='text-[25px] font-semibold'>5,423</h1>
              <span className='flex text-[14px]'><span className='flex items-center text-[#00AC4F] text-[15px] font-bold gap-0.75'><span className='text-[16px]'><FaArrowUp /></span>16%</span> this month</span>
            </div>
          </div>
          <div className='flex gap-5 items-center border-r border-[#F0F0F0] pr-10'>
            <div><img src={g2} alt="" /></div>
            <div>
              <span className='text-[#ACACAC]'>Members</span>
              <h1 className='text-[25px] font-semibold'>1,893</h1>
              <span className='flex text-[14px]'><span className='flex items-center text-[#D0004B] text-[15px] font-bold gap-0.75'><span className='text-[16px]'><FaArrowDown /></span>1%</span> this month</span>
            </div>
          </div>
          <div className='flex gap-5 items-center pr-10'>
            <div><img src={g3} alt="" /></div>
            <div>
              <span className='text-[#ACACAC]'>Active Now</span>
              <h1 className='text-[25px] font-semibold'>189</h1>
              <div className='flex relative items-center'>
                <div className='z-1'><img src={human1} alt="" /></div>
                <div className='absolute z-2 p-0.5 rounded-[100%] right-10.5'><img src={human2} alt="" /></div>
                <div className='absolute z-3 p-0.5 rounded-[100%] right-6'><img src={human3} alt="" /></div>
                <div className='absolute z-4 p-0.5 rounded-[100%] right-2'><img src={human4} alt="" /></div>
                <div className='absolute z-5 p-0.5 rounded-[100%] -right-2'><img src={human5} alt="" /></div>
              </div>
            </div>
          </div>
        </div>
        <div className='bg-white mt-8 rounded-[30px]'>
          <div className='flex justify-between items-center py-10 px-8 mb-10'>
            <div>
              <h1 className='font-semibold text-[22px] mb-1.75'>All Customers</h1>
              <span className='text-[#16C098]'>Active Members</span>
            </div>
            <form action="" className='flex gap-4'>
              <div className='bg-[#F5F8FE] flex items-center rounded-xl py-1.75 pl-2 pr-8'><div className='text-[gray] text-[25px]'><CiSearch /></div><input type="text" placeholder='Search' className='focus:outline-0' /></div>
              <button className='bg-[#F5F8FE] flex items-center rounded-xl py-1.75 px-2 gap-2.75 '><span className='text-[gray]'>Short by : <span className='text-black'>Newest</span></span><FaChevronDown /></button>
            </form>
          </div>
          <div className='pl-8 mb-7.5'>
            <table className='w-full text-left overflow-x-auto '>
              <thead className='border-b border-[#EEEEEE]'>
                <tr>
                  <th className='text-[#B5B7C0] font-medium pb-3'>Customer Name</th>
                  <th className='text-[#B5B7C0] font-medium pb-3'>Company</th>
                  <th className='text-[#B5B7C0] font-medium pb-3'>Phone Number</th>
                  <th className='text-[#B5B7C0] font-medium pb-3'>Email</th>
                  <th className='text-[#B5B7C0] font-medium pb-3'>Country</th>
                  <th className='text-[#B5B7C0] font-medium pb-3'>Status</th>
                </tr>
              </thead>
              <tbody>
                {
                  customer.map((item, index) => (
                    <tr key={index}>
                      <td className='py-5 border-b border-[#EEEEEE]'>{item.name}</td>
                      <td className='py-5 border-b border-[#EEEEEE]'>{item.comp}</td>
                      <td className='py-5 border-b border-[#EEEEEE]'>{item.phn}</td>
                      <td className='py-5 border-b border-[#EEEEEE]'>{item.email}</td>
                      <td className='py-5 border-b border-[#EEEEEE]'>{item.coun}</td>
                      <td className='py-5 border-b border-[#EEEEEE]'><img src={item.img} alt="" /></td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
          </div>
          <div className='px-8 flex justify-between items-center pb-10'>
            <span className='font-medium text-[#B5B7C0]'>Showing data 1 to 8 of  256K entries</span>
            <div className='flex items-center gap-3'>
              <button className='py-2.5 px-2.5 rounded-sm bg-[#F5F5F5] border border-[#EEEEEE]'><FaAngleLeft /></button>
              <button className='py-1.5 px-3.75 rounded-sm text-white font-medium bg-[#5932EA] border border-[#5932EA]'>1</button>
              <button className='py-1.5 px-3.75 rounded-sm text-[#404B52] font-medium bg-[#F5F5F5] border border-[#EEEEEE]'>2</button>
              <button className='py-1.5 px-3.75 rounded-sm text-[#404B52] font-medium bg-[#F5F5F5] border border-[#EEEEEE]'>3</button>
              <button className='py-1.5 px-3.75 rounded-sm text-[#404B52] font-medium bg-[#F5F5F5] border border-[#EEEEEE]'>4</button>
              <span className='font-semibold text-[24px]'>...</span>
              <button className='py-1.5 px-2.5 rounded-sm text-[#404B52] font-medium bg-[#F5F5F5] border border-[#EEEEEE]'>40</button>
              <button className='py-2.5 px-2.5 rounded-sm bg-[#F5F5F5] border border-[#EEEEEE]'><FaAngleRight /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
