import React, { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate, useParams } from "react-router-dom"
import { updateUser } from "../slices/userDetailSlice"
import { toast } from "react-toastify"

const EditForm = () => {
  const { users, loading } = useSelector((state) => state.userDetailSlice)
  const { id } = useParams()
  const [user, setUser] = useState(null)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      id: "",
      name: "",
      email: "",
      age: "",
      gender: ""
    }
  })

  useEffect(() => {
    if (id) {
      const user = users.find((user) => user.id === id)
      setUser(user)
    }
  }, [id])

  // Populate form data when user is first time loaded
  useEffect(() => {
    if (user) {
      reset({
        id: user.id || "",
        name: user.name || "",
        email: user.email || "",
        age: user.age || "",
        gender: user.gender || ""
      })
    }
  }, [user, reset])

  // const watchedValues = watch()
  // useEffect(() => {
  //   console.log("Form values updated:", watchedValues)
  // }, [watchedValues])

  const onSubmit = async (data) => {
    try {
      await dispatch(updateUser(data)).unwrap()
      toast.success("User updated successfully!")
      navigate("/list")
    } catch (error) {
      console.error("Error updating user:", error)
      toast.error("Failed to update user.")
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
      <h2 className="text-2xl font-semibold mb-6 text-center text-blue-600">Edit User</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block mb-2 text-gray-700 font-medium">Name</label>
          <input
            type="text"
            {...register("name", {
              required: "Name is required",
              maxLength: {
                value: 15,
                message: "Name must be at most 15 characters"
              }
            })}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${
              errors.name ? "border-red-500 ring-red-500" : "focus:ring-blue-500"
            }`}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block mb-2 text-gray-700 font-medium">Email</label>
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                message: "Invalid email address"
              }
            })}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${
              errors.email ? "border-red-500 ring-red-500" : "focus:ring-blue-500"
            }`}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        {/* Age */}
        <div>
          <label className="block mb-2 text-gray-700 font-medium">Age</label>
          <input
            type="number"
            {...register("age", {
              required: "Age is required",
              min: {
                value: 18,
                message: "Age must be at least 18"
              },
              max: {
                value: 100,
                message: "Age must be less than or equal to 100"
              }
            })}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${
              errors.age ? "border-red-500 ring-red-500" : "focus:ring-blue-500"
            }`}
          />
          {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age.message}</p>}
        </div>

        {/* Gender */}
        <div>
          <label className="block mb-2 text-gray-700 font-medium">Gender</label>
          <div className="flex items-center gap-6 mt-2">
            {["Male", "Female", "Other"].map((gender) => (
              <label key={gender} className="flex items-center gap-2 text-gray-700">
                <input
                  type="radio"
                  value={gender}
                  {...register("gender", {
                    required: "Gender is required"
                  })}
                  className="text-blue-600 focus:ring-blue-500"
                />
                {gender}
              </label>
            ))}
          </div>
          {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-all duration-300 cursor-pointer"
        >
          Update User
        </button>
        <button
          className="w-full border-1 border-gray-400 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-700 hover:text-white transition-all duration-300 cursor-pointer"
          onClick={(e) => {
            e.preventDefault()
            navigate("/list")
          }}
        >
          Cancel
        </button>
      </form>
    </div>
  )
}

export default EditForm
