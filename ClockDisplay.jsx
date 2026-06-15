import React from 'react';
import './ClockDisplay.css';

const ClockDisplay = (props) => {
  const { time } = props;

  const formattedTime = time.toLocaleTimeString('ru-RU');
  const formattedDate = time.toLocaleDateString('ru-RU', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="clock-card">
      <div className="clock-title">Текущее время</div>
      <div className="clock-time">{formattedTime}</div>
      <div className="clock-date">{formattedDate}</div>
    </div>
  );
};

export default ClockDisplay;