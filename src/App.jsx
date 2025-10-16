import { useState } from 'react'
import './App.css'

const eventsList = [
  ['2', 'Dussehra', 'Puja of Durga Maa'],
  ['19', 'Diwali', 'Festival of Lights']
]

const dates = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]

function App() {
  const [selectedDate, setSelectedDate] = useState(null)

  return (
    <>
      <h1>October Month</h1>
      <ul className="calender">
        {dates.map((date) => {
          const event = eventsList.find(event => event[0] === String(date))
          return (
            <li className="date" key={date}>
              <button
                className={`date-button${selectedDate === date ? ' selected' : ''}`}
                onClick={() => setSelectedDate(date)}
              >
                {date}
              </button>
              {selectedDate === date && event && (
                <p>
                  {event[1]} <br /> {event[2]}
                </p>
              )}
            </li>
          )
        })}
      </ul>
    </>
  )
}

export default App
