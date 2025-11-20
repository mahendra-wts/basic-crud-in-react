import React, { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { createUser } from "../slices/userDetailSlice"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"

const Form = () => {
  // const [formData, setFormData] = useState({
  //   name: "",
  //   email: "",
  //   age: "",
  //   gender: ""
  // })

  const dispatch = useDispatch()
  const navigate = useNavigate()

  // const handleChange = (e) => {
  //   const { name, value } = e.target
  //   setFormData((prev) => ({ ...prev, [name]: value }))
  // }

  //  const handleSubmit = (e) => {
  //   e.preventDefault()
  //   console.log("Submitted:", formData)
  //   dispatch(createUser(formData))
  //   setFormData({
  //     name: "",
  //     email: "",
  //     age: "",
  //     gender: ""
  //   })
  // }

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      age: "",
      gender: ""
    }
  })

  const onSubmit = async (data) => {
    try {
      await dispatch(createUser(data)).unwrap()
      toast.success("User added successfully!")
      reset()
      navigate("/list")
    } catch (error) {
      console.error(error)
      toast.error("Something went wrong.")
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
      <h2 className="text-2xl font-semibold mb-6 text-center text-blue-600">Create New User</h2>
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
          Create User
        </button>
      </form>
    </div>
  )
}

export default Form
