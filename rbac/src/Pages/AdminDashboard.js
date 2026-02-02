import React from 'react'
import { useSelector } from 'react-redux'

export default function AdminDashboard() {
    const {name} = useSelector((state) => state.user);
  return (
    <>
    <h2>Admin Dashboard</h2>
      <p>Welcome Admin {name}!</p>
    </>
  )
}
