
import React from 'react'
import instaText from '../assets/insta-text.webp'
import { FaHome, FaSearch, FaCompass, FaFilm, FaFacebookMessenger, FaHeart, FaPlus, FaUser, FaListAlt } from 'react-icons/fa'
import { SiThreads } from 'react-icons/si'
import { HiPlus } from 'react-icons/hi'
 import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  return (
    <>
      <div className="fixed left-0 top-0 hidden h-screen w-20 flex-col border-r border-gray-200 px-4 py-8 lg:flex xl:w-60">
        
        <img className="mb-10 w-28" src={instaText} alt="Instagram Text" />

        <div className="*:flex *:items-center *:gap-4 *:rounded-lg *:py-3 *:text-xl *:hover:bg-gray-100 cursor-pointer">
          <div><FaHome /> <span className="hidden xl:block">Home</span></div>
          <div><FaSearch /> <span className="hidden xl:block">Search</span></div>
          <div><FaCompass /> <span className="hidden xl:block">Explore</span></div>
          <div><FaFilm /> <span className="hidden xl:block">Reels</span></div>
          <div><FaFacebookMessenger /> <span className="hidden xl:block">Messages</span></div>
          <div><FaHeart /> <span className="hidden xl:block">Notifications</span></div>
          <div><HiPlus /> <span className="hidden xl:block">Create</span></div>
          <div><FaUser /> <span className="hidden xl:block">Profile</span></div>
        </div>

        <div className="mt-auto *:flex *:items-center *:gap-4 *:rounded-lg *:py-3 *:text-xl *:hover:bg-gray-100 cursor-pointer">
          <div><SiThreads /> <span className="hidden xl:block">Threads</span></div>
          <div><FaListAlt /> <span className="hidden xl:block">More</span></div>
        </div>

      </div>

      {/* Mobile bottom navigation */}
      {/* Mobile top bar */}
      <div className="fixed top-0 left-0 z-50 h-16 w-full bg-white lg:hidden">
      <HiPlus className="absolute left-5 top-5 text-2xl" />

      <img
        className="absolute left-1/2 top-4 w-24 -translate-x-1/2"
        src={instaText}
        alt="Instagram"
      />

        <button
            type="button"
            onClick={() => navigate("/suggestions")}
            className="...">
            <FaHeart className="absolute right-5 top-5 text-2xl" />
    </button>
      
</div>
      <div className="fixed bottom-0 left-0 z-50 flex w-full justify-around border-t border-gray-200 bg-white py-3 lg:hidden cursor-pointer">
        <FaHome className="text-xl" />
        <FaSearch className="text-xl" />
        <FaCompass className="text-xl" />
        <FaFilm className="text-xl" />
        <FaUser className="text-xl" />
      </div>
    </>
  )
}

export default Sidebar