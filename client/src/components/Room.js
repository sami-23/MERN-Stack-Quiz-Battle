// Room component for handling quiz and chat
import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';
import { useParams } from 'react-router-dom';

const socket = io('http://localhost:5000');

function Room() {
  const { id } = useParams();
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([]);

  useEffect(() => {
    socket.emit('joinRoom', { room: id, user: 'Anonymous' });

    socket.on('message', (message) => {
      setChat((prevChat) => [...prevChat, message]);
    });

    return () => {
      socket.disconnect();
    };
  }, [id]);

  const handleSendMessage = () => {
    socket.emit('sendMessage', { room: id, message });
    setMessage('');
  };

  return (
    <div className="room">
      <h2>Room: {id}</h2>
      <div className="chat">
        {chat.map((msg, index) => (
          <p key={index}>{msg}</p>
        ))}
      </div>
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button onClick={handleSendMessage}>Send</button>
    </div>
  );
}

export default Room;