import React, { use } from "react"
import { useDispatch, useSelector } from "react-redux"
import { deleteUser, fetchUsers } from "../slices/userDetailSlice"
import { useEffect } from "react"
import CustomModal from "./CustomModal"
import { useState } from "react"
import { toast } from "react-toastify"
import { set } from "react-hook-form"
import DeleteModal from "./DeleteModal"
import { Link } from "react-router-dom"

const List = () => {
  const { users, loading, searchData } = useSelector((state) => state.userDetailSlice)
  console.log("🚀 ~ List ~ users:", users)
  const dispatch = useDispatch()

  const [id, setId] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteModal, setDeleteModal] = useState(false)
  const [filterGender, setFilterGender] = useState("")
  console.log("🚀 ~ List ~ filterGender:", filterGender)

  const singleUser = users.find((user) => user.id === id)

  useEffect(() => {
    dispatch(fetchUsers())
  }, [])

  const handleUserDelete = async (id) => {
    try {
      await dispatch(deleteUser(id)).unwrap()
      setDeleteModal(false)
      setId(null)
      toast.success("User deleted successfully!")
    } catch (error) {
      setDeleteModal(false)
      setId(null)
      toast.error("Failed to delete user.")
      console.error("Error deleting user:", error)
    }
  }

  return (
    <>
      <div className="max-w-5xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold mb-6 text-blue-600 text-start">All Users</h2>
          <div className="filter-btn-grp flex gap-6 mb-4">
            <div className="flex items-center gap-2">
              <input
                type="radio"
                name="all"
                id="all"
                value={""}
                checked={filterGender === ""}
                onChange={() => setFilterGender("")}
              />
              <label htmlFor="all" className="cursor-pointer">
                All
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="radio"
                name="male"
                id="male"
                value={"Male"}
                checked={filterGender === "Male"}
                onChange={(e) => setFilterGender(e.target.value)}
              />
              <label htmlFor="male" className="cursor-pointer">
                Male
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="radio"
                name="female"
                id="female"
                value={"Female"}
                checked={filterGender === "Female"}
                onChange={(e) => setFilterGender(e.target.value)}
              />
              <label htmlFor="female" className="cursor-pointer">
                Female
              </label>
            </div>
          </div>
        </div>

        {loading && <p className="text-center text-blue-600 mb-4">Loading users...</p>}

        {!loading && users.length === 0 && (
          <p className="text-center text-gray-500">No users found.</p>
        )}

        {!loading && users.length > 0 && (
          <div className="overflow-x-auto">
            <div className="max-h-150 overflow-y-auto rounded">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-blue-600 sticky top-0">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                      Age
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                      Gender
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users &&
                    users
                      .filter((user) => {
                        if (searchData === "") {
                          return user
                        } else {
                          return user.name.toLowerCase().includes(searchData.toLowerCase())
                        }
                      })
                      .filter((user) => {
                        if (filterGender === "Male") {
                          return user.gender === filterGender
                        } else if (filterGender === "Female") {
                          return user.gender === filterGender
                        } else return user
                      })
                      .map((user) => (
                        <tr key={user.id} className="hover:bg-blue-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap text-gray-700">{user.name}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                            {user.email}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-gray-700">{user.age}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                            {user.gender}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <button
                              className="text-sm text-green-600 hover:underline mr-4 cursor-pointer"
                              onClick={() => {
                                setId(user.id)
                                setModalOpen(true)
                              }}
                            >
                              View
                            </button>
                            <Link
                              to={`/edit/${user.id}`}
                              className="text-sm text-blue-600 hover:underline mr-4 cursor-pointer"
                              onClick={() => console.log("Edit", user.id)}
                            >
                              Edit
                            </Link>
                            <button
                              className="text-sm text-red-600 hover:underline cursor-pointer"
                              onClick={() => {
                                setId(user.id)
                                setDeleteModal(true)
                              }}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      {modalOpen && <CustomModal id={id} setModalOpen={setModalOpen} />}
      {deleteModal && (
        <DeleteModal id={id} setDeleteModal={setDeleteModal} handleUserDelete={handleUserDelete} />
      )}
    </>
  )
}

export default List
