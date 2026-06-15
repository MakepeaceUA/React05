import React, { useState, useEffect } from 'react';
import ClockDisplay from './components/ClockDisplay';
import './App.css';

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []); 

  return (
    <div className="app-container">
      <ClockDisplay time={currentTime} />
    </div>
  );
}

export default App;
