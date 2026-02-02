import { useSelector } from 'react-redux'

function HomeDashboard() {
      const { name, role } = useSelector((state) => state.user);

  return (
    <>
        <h2>Home Dashboard</h2>
      <p>Welcome {name}!</p>
      <p>Your role: {role}</p>
    </>
  )
}

export default HomeDashboard