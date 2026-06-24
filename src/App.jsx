import StickerCard from './components/stickercard'
import { stickers } from './data/stickers'
import './App.css'

const statusOptions = ['tengo', 'repetida', 'falta']

function App() {
  return (
    <main style={{ padding: '24px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Album Mundial 2026</h1>
      {stickers.slice(0, 5).map((sticker, index) => (
        <StickerCard
          key={sticker.id}
          number={sticker.id}
          name={sticker.name}
          group={sticker.group || 'Especial'}
          status={statusOptions[index % statusOptions.length]}
        />
      ))}
    </main>
  )
}

export default App
