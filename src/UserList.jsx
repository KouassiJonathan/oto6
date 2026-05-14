import React, { useEffect, useState } from 'react'
import axios from 'axios'

function UserList() {

    const [listOfUser, setListOfUser] = useState([])

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then((res) => {
                setListOfUser(res.data)
            })
            .catch((err) => {
                console.log(err)
            })
    }, [])

    return (
        <div style={{ padding: "20px" }}>
            <h1>Liste des utilisateurs</h1>

            {listOfUser.map((user) => (
                <div key={user.id} style={{
                    border: "1px solid black",
                    margin: "10px",
                    padding: "10px",
                    borderRadius: "8px"
                }}>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                    <p>{user.phone}</p>
                    <p>{user.website}</p>
                </div>
            ))}
        </div>
    )
}

export default UserList