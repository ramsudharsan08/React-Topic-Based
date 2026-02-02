import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../slices/userSlice';

export default function Login() {
    const [name, setName] = useState('');
    const [role, setRole] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const handleSumbit = (e) => {
        e.preventDefault();
        dispatch(login({name, role}));
         if (role === 'admin') {
            navigate('/admin')
         }
        else if (role === 'user') {
         navigate('/home')
        } else {
            navigate('/')
        }

    }
  return (
    <form onSubmit={handleSumbit}>
        <h1>Login</h1>
        <input type='text' placeholder='Name' value={name} onChange={(e) => setName(e.target.value)}/>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value= "no selection">no selection</option>
            <option value= "user">user</option>
            <option value = "admin">admin</option>
        </select>
        <button type='sumbit'>Login</button>
    </form>
  )
}
