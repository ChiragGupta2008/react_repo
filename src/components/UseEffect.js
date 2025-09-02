import React, { useState, useEffect } from 'react';
function UserList() {
    const [users, setUsers] = useState([]);
    useEffect(function () {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(function (response) {return response.json();})
        .then(function (data) {setUsers(data);});
    }, []);
    return (
        <div>
        <h2>Users List</h2>
        <ul>
            {users.map(function (user) {
                return <li key={user.id}>{user.name}</li>;
            })}
        </ul>
        </div>
    );
}
export default UserList;
            
