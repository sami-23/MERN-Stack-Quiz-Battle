// Leaderboard component
import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Leaderboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      const result = await axios.get('/api/user/leaderboard');
      setUsers(result.data);
    };
    fetchLeaderboard();
  }, []);

  return (
    <div className="leaderboard">
      <h2>Leaderboard</h2>
      <ul>
        {users.map((user, index) => (
          <li key={index}>
            {user.username}: {user.score} points
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Leaderboard;