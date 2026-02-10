import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import AdminLogin from "./pages/AdminLogin"
import AdminSubmissions from "./pages/AdminSubmissions"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/submissions" element={<AdminSubmissions />} />
      </Routes>
    </BrowserRouter>
  )
}
