import { useNavigate } from "react-router-dom";
import { useUsers } from "../context/UserContext";
import { useState } from "react";

export default function UserForm() {
const navigate = useNavigate();

const {addUser} = useUsers()
const [form, setForm] = useState({
    name: "",
    email: "",
    city: "",
    company: ""
});

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
        ...form,
        [e.target.name]: e.target.value
    })
}
const submit = () => {
    addUser({
        id: Date.now(),
        ...form
    })
    navigate("/");
}

    return (
        <div>   
            <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} />
            <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
            <input type="text" name="city" placeholder="City" value={form.city} onChange={handleChange} />
            <input type="text" name="company" placeholder="Company" value={form.company} onChange={handleChange} />
            <button onClick={submit}>Add User</button>
        </div>
    )
}