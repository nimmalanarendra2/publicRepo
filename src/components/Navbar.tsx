import { Link } from "react-router-dom";

export default function Navbar() {
return (
    <nav>
        <Link to="/">Users</Link>
        <Link to="/add-user">Add User</Link>
    </nav>
)                      

}