import { useState } from 'react'
import StickerCard from './components/stickercard'
import { stickers } from './data/stickers'
import './App.css'

const statusOrder = ['falta', 'tengo', 'repetida']

function App() {
  const [statuses, setStatuses] = useState(() =>
    stickers.reduce((acc, sticker) => {
      acc[sticker.id] = 'falta'
      return acc
    }, {})
  )

  const handleStatusChange = (id) => {
    setStatuses((prevStatuses) => {
      const currentStatus = prevStatuses[id] || 'falta'
      const currentIndex = statusOrder.indexOf(currentStatus)
      const nextStatus = statusOrder[(currentIndex + 1) % statusOrder.length]

      return {
        ...prevStatuses,
        [id]: nextStatus,
      }
    })
  }

  return (
    <main style={{ padding: '24px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Album Mundial 2026</h1>
      {stickers.slice(0, 5).map((sticker) => (
        <StickerCard
          key={sticker.id}
          number={sticker.id}
          name={sticker.name}
          group={sticker.group || 'Especial'}
          status={statuses[sticker.id] || 'falta'}
          onStatusChange={() => handleStatusChange(sticker.id)}
        />
      ))}
    </main>
  )
}

export default App
