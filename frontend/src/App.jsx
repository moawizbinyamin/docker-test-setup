import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('Loading...');
  const [timestamp, setTimestamp] = useState('');

  useEffect(() => {
    // Fetch from backend
    fetch('http://localhost:5000/api/hello')
      .then(response => response.json())
      .then(data => {
        setMessage(data.message);
        setTimestamp(data.timestamp);
      })
      .catch(error => {
        console.error('Error fetching from backend:', error);
        setMessage('Hello World from Frontend!');
      });
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 Hello World Application</h1>
        <div className="card">
          <h2>{message}</h2>
          {timestamp && (
            <p className="timestamp">
              Timestamp: {new Date(timestamp).toLocaleString()}
            </p>
          )}
        </div>
        <div className="info">
          <p>Frontend: React + Vite</p>
          <p>Backend: Node.js + Express</p>
          <p>Containerized with Docker 🐳</p>
        </div>
      </header>
    </div>
  )
}

export default App

