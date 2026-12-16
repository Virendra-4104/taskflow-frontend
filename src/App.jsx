import Landing from "./page/Landing"
import { Route, Routes } from "react-router"
import Hero from "./section/Hero"
import Feature from "./section/Feature"
import Login from "./component/Login"
import PublicLayout from "./layout/PublicLayout"
import Register from "./component/Register"

function App() {
  return (
    <>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
