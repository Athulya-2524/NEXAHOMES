import React from 'react'
import { AiOutlineFileSearch } from 'react-icons/ai'
import { IoBookmarksOutline, IoTicketOutline } from 'react-icons/io5'
import { RiFileList3Line } from 'react-icons/ri'

function Features() {
  return (
    <section className="w-full bg-white my-8">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center ">

          {/* Item 1 */}
          <div className="flex items-center justify-center gap-3 cursor-pointer">
            <RiFileList3Line className="w-6 h-6 text-black" />
            <span className="text-2xl font-medium text-gray-800">
              Detailed Listings
            </span>
          </div>

          {/* Item 2 */}
          <div className="flex items-center justify-center gap-3 cursor-pointer">
            <AiOutlineFileSearch className="w-6 h-6 text-black" />
            <span className="text-2xl font-medium text-gray-800">
              Property Search
            </span>
          </div>

          {/* Item 3 */}
          <div className="flex items-center justify-center gap-3 cursor-pointer">
            <IoBookmarksOutline className="w-6 h-6 text-black" />
            <span className="text-2xl font-medium text-gray-800">
              Saved Favorites
            </span>
          </div>

          {/* Item 4 */}
          <div className="flex items-center justify-center gap-3 cursor-pointer">
            <IoTicketOutline className="w-6 h-6 text-black" />
            <span className="text-2xl font-medium text-gray-800">
              Book Visits
            </span>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Features