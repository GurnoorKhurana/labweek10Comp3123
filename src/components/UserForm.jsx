import React, { useState } from 'react'

const DEFAULT_VALUES = {
    username: '',
    email: '',
    password: '',
    city: 'toronto'
}
export default function UserForm() {
    const [userData, setUserData] = useState(DEFAULT_VALUES)

    const handleValueChange = (e) => {
        const { name, value } = e.target
        setUserData({
            ...userData,
            [name]: value
        })
    }

    const submitForm = (e) => {
        e.preventDefault()
        console.log('Form submitted:', userData)
        //Call API for submitting form data.
    }

    return (
        <div>
            <h2>User Form Component</h2>
            <form onSubmit={submitForm}>
                <label>Username:
                    <input type="text" 
                    name="username"
                    placeholder="Enter username"
                    value={userData.username} 
                    onChange={handleValueChange}/>
                </label>
                <label>Email:
                    <input type="email" 
                    name="email"
                    placeholder="Enter email"
                    value={userData.email} 
                    onChange={handleValueChange}/>
                </label>
                <label>Password:
                    <input type="password" 
                    name="password"
                    placeholder="Enter password"
                    value={userData.password}
                    onChange={handleValueChange}/>
                </label>
                <br />
                <label>City:
                    <select name="city" onChange={handleValueChange}>
                        <option value="newyork">New York</option>
                        <option value="losangeles">Los Angeles</option>
                        <option value="chicago">Chicago</option>
                        <option value="toronto">Toronto</option>
                        </select>
                </label>
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}