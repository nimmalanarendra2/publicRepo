import { useState } from "react";
import {  useUsers } from "../context/UserContext";

export default function UserTable() {

    const {users} = useUsers()

    const [ascending, setAscending] = useState(true);
    const [sortColumn, setSortColumn] = useState("name");

    const sortedUsers = [...users].sort((a, b) => {
        const first = a[sortColumn].toLowerCase();
        const second = b[sortColumn].toLowerCase();
        if (first < second) return ascending ? -1 : 1;
        if (first > second) return ascending ? 1 : -1;
        return 0;
    });

    const sort = (column: string) => {
        if (sortColumn === column) {
            setAscending(!ascending);
        } else {
            setSortColumn(column);
            setAscending(true);
        }   
    }

    return (
        <table>
            <thead>
                <tr>
                    <th onClick={() => sort("name")}>Name</th>
                    <th onClick={() => sort("email")}>Email</th>
                    <th onClick={() => sort("city")}>City</th>
                    <th onClick={() => sort("company")}>Company</th>
                </tr>
            </thead>
            <tbody>
                {sortedUsers.map((user) => (
                    <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.city}</td>
                        <td>{user.company}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}