import { BrowserRouter, Route, Routes } from "react-router-dom";
import { UserProvider } from "./context/UserContext";
import Navbar from "./components/Navbar";
import UserPage from "./pages/UserPage";
import AddUserPage from "./pages/AddUserPage";

function App() {
  return (
    <BrowserRouter>
    <UserProvider>
      <Navbar />
    <Routes>
      <Route path="/" element={<UserPage />} />
    </Routes>
    <Routes>
      <Route path="/add-user" element={<AddUserPage />} />
    </Routes>
    </UserProvider>
    </BrowserRouter>
  )
}

export default App;