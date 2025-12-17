import { useState, useEffect } from 'react';
import './Stoplight.css';

type LightState = 'red' | 'yellow' | 'green';

function Stoplight() {
  const [currentLight, setCurrentLight] = useState<LightState>('green');

  useEffect(() => {
    const timings: Record<LightState, number> = {
      green: 5000,  // Green is on for 5 seconds
      yellow: 1000, // Yellow is on for 1 second
      red: 2000,    // Red is on for 2 seconds
    };

    const sequence: LightState[] = ['green', 'yellow', 'red'];
    let currentIndex = 0;
    let timeoutId: number;

    const cycleLights = () => {
      const light = sequence[currentIndex];
      setCurrentLight(light);
      
      timeoutId = window.setTimeout(() => {
        currentIndex = (currentIndex + 1) % sequence.length;
        cycleLights();
      }, timings[light]);
    };

    cycleLights();

    // Cleanup function to clear timeout on unmount
    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  return (
    <div className="stoplight-container">
      <div className="light-wrapper">
        <div className={`light red ${currentLight === 'red' ? 'on' : 'off'}`}>
          <span className="light-label">Red</span>
        </div>
        <div className="status-indicator">
          {currentLight === 'red' ? '(On)' : '(Off)'}
        </div>
      </div>
      <div className="light-wrapper">
        <div className={`light yellow ${currentLight === 'yellow' ? 'on' : 'off'}`}>
          <span className="light-label">Yellow</span>
        </div>
        <div className="status-indicator">
          {currentLight === 'yellow' ? '(On)' : '(Off)'}
        </div>
      </div>
      <div className="light-wrapper">
        <div className={`light green ${currentLight === 'green' ? 'on' : 'off'}`}>
          <span className="light-label">Green</span>
        </div>
        <div className="status-indicator">
          {currentLight === 'green' ? '(On)' : '(Off)'}
        </div>
      </div>
    </div>
  );
}

export default Stoplight;

