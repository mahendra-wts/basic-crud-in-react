import React from "react"
import { useSelector } from "react-redux"

const CustomModal = (props) => {
  const { id, setModalOpen } = props
  const { users } = useSelector((state) => state.userDetailSlice)

  const singleUser = users.find((user) => user.id === id)
  return (
    <div className="modal fixed inset-0 flex items-center justify-center bg-gray-800/50">
      <div className="modal-content bg-white rounded-xl shadow-lg w-100 p-8 h-auto relative">
        <div
          className="modal-close absolute right-3 top-3 cursor-pointer"
          onClick={() => setModalOpen(false)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M18.3 5.71a.996.996 0 0 0-1.41 0L12 10.59L7.11 5.7A.996.996 0 1 0 5.7 7.11L10.59 12L5.7 16.89a.996.996 0 1 0 1.41 1.41L12 13.41l4.89 4.89a.996.996 0 1 0 1.41-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4"
            />
          </svg>
        </div>
        <div className="modal-title text-lg font-semibold mb-4">Modal Title</div>
        <div className="modal-body">
          <div className="flex items-center gap-2">
            <span className="text-gray-700 font-bold">Name :</span>
            <span>{singleUser.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-700 font-bold">Email :</span>
            <span>{singleUser.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-700 font-bold">Age :</span>
            <span>{singleUser.age}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-700 font-bold">Gender :</span>
            <span>{singleUser.gender}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomModal
