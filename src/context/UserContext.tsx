import { createContext, useContext, useEffect, useState } from "react";
import type { User } from "../types/Users";
import { getUsers } from "../api/userApi";

interface ContextType {
    users: User[];
    addUser: (user: User) => void;
}

const UserContext = createContext({} as ContextType);

export const UserProvider = ({children}: any) => {
const [users, setUsers] = useState<User[]>([]);

useEffect(()=>{
    loadUsers();
},[])

const loadUsers = async () => {
    const data = await getUsers();

    const mapped = data.map((user: any) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        city: user.address.city,
        company: user.company.name
    })).sort((a: User, b: User) => a.name.localeCompare(b.name));
    setUsers(mapped);
}
const addUser = (user: User) => {
    setUsers(prevUsers => [...prevUsers, user]);
}

return (
    <UserContext.Provider value={{users, addUser}}>
        {children}
    </UserContext.Provider>
)
}

export const useUsers = () => useContext(UserContext);
