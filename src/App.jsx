import { useState } from "react"
import Header from "./components/header"
import Form from "./components/Form"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import List from "./components/List"
import "react-toastify/dist/ReactToastify.css"
import { ToastContainer } from "react-toastify"
import EditForm from "./components/EditForm"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route exact path="/" element={<Form />} />
          <Route exact path="/list" element={<List />} />
          <Route exact path="/edit/:id" element={<EditForm />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  )
}

export default App
