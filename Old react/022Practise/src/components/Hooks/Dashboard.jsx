import React, { useState, useEffect, useMemo, useCallback } from 'react';

// Child Component to display filtered list of users (Memoized to prevent unnecessary re-renders)
const UserList = React.memo(({ users }) => {
  console.log("UserList rendered");
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
});

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetching data on mount (useEffect)
  useEffect(() => {
    console.log("useffected used");
    
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []); // Empty dependency array, so this runs once on mount

  // Memoizing the filtered list of users to avoid recalculation unless `filter` or `users` changes
  const filteredUsers = useMemo(() => {
    console.log("Filtering users");
    return users.filter((user) => user.name.toLowerCase().includes(filter.toLowerCase()));
  }, [filter, users]); // Only recompute when `filter` or `users` changes

  // Memoizing the setFilter function to prevent its re-creation on every render
  const handleFilterChange = useCallback((e) => {
    setFilter(e.target.value);
  }, []); // Empty array, so this function is created only once

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1>Dashboard</h1>
      <input
        type="text"
        placeholder="Filter users by name"
        value={filter}
        onChange={handleFilterChange}
      />
      <UserList users={filteredUsers} />
    </div>
  );
}

export default Dashboard;
