function StickerCard({ number, name, group, status, onStatusChange }) {
  const statusColors = {
    tengo: '#4caf50',
    repetida: '#ffeb3b',
    falta: '#9e9e9e',
  }

  return (
    <div
      onClick={onStatusChange}
      style={{
        backgroundColor: statusColors[status] || '#e0e0e0',
        color: '#111',
        borderRadius: '8px',
        padding: '16px',
        margin: '12px 0',
        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)',
        maxWidth: '280px',
        cursor: 'pointer',
        transition: 'background-color 0.2s ease',
      }}
    >
      <strong>Número:</strong> {number}
      <br />
      <strong>Nombre:</strong> {name}
      <br />
      <strong>Grupo:</strong> {group}
      <br />
      <strong>Estado:</strong> {status}
    </div>
  )
}

export default StickerCard
