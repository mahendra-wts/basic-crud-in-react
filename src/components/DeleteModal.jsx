import React from "react"
import { useSelector } from "react-redux"

const DeleteModal = (props) => {
  const { id, setDeleteModal, handleUserDelete } = props
  const { users } = useSelector((state) => state.userDetailSlice)

  const singleUser = users.find((user) => user.id === id)
  return (
    <div className="modal fixed inset-0 flex items-center justify-center bg-gray-800/50">
      <div className="modal-content bg-white rounded-xl shadow-lg w-100 p-8 h-auto relative">
        <div
          className="modal-close absolute right-3 top-3 cursor-pointer"
          onClick={() => setDeleteModal(false)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M18.3 5.71a.996.996 0 0 0-1.41 0L12 10.59L7.11 5.7A.996.996 0 1 0 5.7 7.11L10.59 12L5.7 16.89a.996.996 0 1 0 1.41 1.41L12 13.41l4.89 4.89a.996.996 0 1 0 1.41-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4"
            />
          </svg>
        </div>
        <div className="modal-title text-lg font-semibold mb-4 text-center">
          Are you sure you want to delete
          <br /> {singleUser?.name}?
        </div>
        <div className="modal-footer flex justify-center mt-8 gap-3">
          <button
            className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 cursor-pointer"
            onClick={() => handleUserDelete(singleUser?.id)}
          >
            Yes, Delete
          </button>
          <button
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 ml-2 cursor-pointer"
            onClick={() => setDeleteModal(false)}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteModal
