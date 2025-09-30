import { useState } from 'react'
import './App.css'

type CinemaBookingProps = {
  config: ConfigProps
}

type ConfigProps = {
  bookedSeats: string[],
  layout: Layout,
  seatTypes: SeatType[],
  onBookingComplete: () => void,
  currency: string
}

type Layout = {
  rows: number,
  seatsPerRow: number,
  aislePosition: number
}

type SeatType = {
  name: string,
  price: number,
  rows: number[]
}

const defaultConfig = {
  bookedSeats: ['A-8', 'B-5', 'C-4'],
  layout: {
    rows: 8,
    seatsPerRow: 12,
    aislePosition: 6
  },
  seatTypes: [
    {
      name: 'Premium',
      price: 400,
      rows: [0, 1]
    },
    {
      name: 'Regular',
      price: 250,
      rows: [2, 3, 4]
    },
    {
      name: 'Value',
      price: 150,
      rows: [5, 6, 7]
    }
  ],
  onBookingComplete: () => console.log('Booked'),
  currency: 'Rs.'
}

function CinemaBookingComponent({ config }: CinemaBookingProps) {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([])

  const toggleSeat = (seatLabel: string) => {

    setSelectedSeats(prev => 
      prev.includes(seatLabel)
        ? prev.filter(seat => seat !== seatLabel) // remove if already selected
        : [...prev, seatLabel] // add if not selected
    )
  }

  const getTotalPrice = () => {
    let price = 0
    for (let seat of selectedSeats) {
      const row = seat[0].charCodeAt(0) - 65
      config.seatTypes.forEach(type => {
        if (type.rows.includes(row)) {
          price += type.price
        }
      })
    }
    return price
  }

  const renderSeatSection = (rows: number, cols: number, offset: number) => {
    return (
        <div 
          className='seat-section'
          style={{gridTemplateColumns: `repeat(${cols}, 1fr)`}}
        >
          {Array.from({ length: rows}).map((_, rowIdx) => 
            Array.from({ length: cols }).map((_, seatIdx) => {
              const seatLabel = `${String.fromCharCode(65 + rowIdx)}-${seatIdx + offset + 1}`
              const isSelected = selectedSeats.includes(seatLabel)
              const isBooked = config.bookedSeats.includes(seatLabel)

              return (
                <button className={`seat ${isSelected ? 'selected' : ''} ${isBooked ? 'booked' : ''}`} onClick={() => toggleSeat(seatLabel)} disabled={isBooked}>
                  {seatLabel}
                </button>
              )}
            ) 
          )}
        </div>
      )
  }

  return (
    <main>
      <h1>Book your seats</h1>
      <div className='screen'></div>
      <div className='seat-container'>
        <div className='seat-section'>
          {renderSeatSection(config.layout.rows, config.layout.aislePosition, 0)}
        </div>
        <div>{/*gap*/}</div>
        <div className='seat-section'>
          {renderSeatSection(config.layout.rows, config.layout.seatsPerRow - config.layout.aislePosition, config.layout.aislePosition)}
        </div>
            
      </div>
      <div className='booking-summary'>
          <h3>Booking summary</h3>
          <p>Selected seats: {selectedSeats.join(', ')}</p>
          <p>Total price: {config.currency}{getTotalPrice()}</p>
          <button onClick={() => config.onBookingComplete()}>Book seats</button>
      </div>
    </main>
  )
}

function App() {
  return (
    <>
      <CinemaBookingComponent config={defaultConfig}/>
    </>
  )
}

export default App
