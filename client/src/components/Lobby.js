// Lobby component where users can join/create rooms
import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import axios from 'axios';

function Lobby() {
  const [roomName, setRoomName] = useState('');
  const history = useHistory();

  const createRoom = async () => {
    // Logic to create a room (typically would involve backend)
    const response = await axios.post('/api/room', { roomName });
    history.push(`/room/${response.data.id}`);
  };

  return (
    <div className="lobby">
      <h2>Join or Create a Room</h2>
      <input
        type="text"
        placeholder="Enter Room Name"
        value={roomName}
        onChange={(e) => setRoomName(e.target.value)}
      />
      <button onClick={createRoom}>Create Room</button>
    </div>
  );
}

export default Lobby;