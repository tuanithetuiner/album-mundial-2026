import { useEffect, useState } from 'react'
import StickerCard from './components/stickercard'
import AlbumSummary from './components/AlbumSummary'
import { stickers } from './data/stickers'
import './App.css'

const statusOrder = ['falta', 'tengo', 'repetida']

function App() {
  const [statuses, setStatuses] = useState(() => {
    const defaultStatuses = stickers.reduce((acc, sticker) => {
      acc[sticker.id] = 'falta'
      return acc
    }, {})

    return defaultStatuses
  })
  const [searchText, setSearchText] = useState('')
  const [activeFilter, setActiveFilter] = useState('todas')

  useEffect(() => {
    const savedStatuses = localStorage.getItem('album-statuses')

    if (savedStatuses) {
      try {
        const parsedStatuses = JSON.parse(savedStatuses)
        setStatuses((prevStatuses) => ({ ...prevStatuses, ...parsedStatuses }))
      } catch (error) {
        console.error('No se pudo cargar los estados guardados', error)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('album-statuses', JSON.stringify(statuses))
  }, [statuses])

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

  const filteredStickers = stickers.filter((sticker) => {
    const normalizedSearch = searchText.trim().toLowerCase()
    const matchesSearch =
      normalizedSearch.length === 0 ||
      sticker.name.toLowerCase().includes(normalizedSearch) ||
      String(sticker.id).includes(normalizedSearch)

    const currentStatus = statuses[sticker.id] || 'falta'
    const matchesFilter =
      activeFilter === 'todas' || currentStatus === activeFilter

    return matchesSearch && matchesFilter
  })

  return (
    <main style={{ padding: '24px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Album Mundial 2026</h1>
      <AlbumSummary stickers={stickers} statuses={statuses} />

      <div style={{ marginBottom: '16px' }}>
        <input
          type="text"
          placeholder="Buscar por nombre o número"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ padding: '8px', width: '260px', marginRight: '8px' }}
        />
      </div>

      <div style={{ marginBottom: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {['todas', 'tengo', 'repetida', 'falta'].map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            style={{
              padding: '8px 12px',
              borderRadius: '6px',
              border: activeFilter === filter ? '2px solid #1e88e5' : '1px solid #ccc',
              backgroundColor: activeFilter === filter ? '#e3f2fd' : '#fff',
              cursor: 'pointer',
            }}
          >
            {filter === 'todas' ? 'Todas' : filter === 'falta' ? 'Faltan' : filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>
        ))}
      </div>

      <p style={{ marginBottom: '12px' }}>
        Figuritas visibles: {filteredStickers.length}
      </p>

      {filteredStickers.slice(0, 5).map((sticker) => (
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
