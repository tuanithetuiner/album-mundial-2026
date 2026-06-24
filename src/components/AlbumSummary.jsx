function AlbumSummary({ stickers, statuses }) {
  const total = stickers.length
  const tengo = stickers.filter((sticker) => statuses[sticker.id] === 'tengo').length
  const repetida = stickers.filter((sticker) => statuses[sticker.id] === 'repetida').length
  const falta = stickers.filter((sticker) => statuses[sticker.id] === 'falta').length
  const porcentaje = total === 0 ? 0 : Math.round((tengo / total) * 100)

  const stats = [
    { label: 'Total', value: total },
    { label: 'Tengo', value: tengo },
    { label: 'Repetidas', value: repetida },
    { label: 'Faltan', value: falta },
  ]

  return (
    <section style={{ marginBottom: '20px', padding: '16px', borderRadius: '10px', backgroundColor: '#f5f5f5' }}>
      <h2 style={{ marginTop: 0, marginBottom: '12px' }}>Resumen del álbum</h2>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        {stats.map((stat) => (
          <div key={stat.label} style={{ minWidth: '110px', padding: '10px 12px', borderRadius: '8px', backgroundColor: '#fff' }}>
            <div style={{ fontSize: '12px', color: '#666', textTransform: 'uppercase' }}>{stat.label}</div>
            <div style={{ fontSize: '20px', fontWeight: '700' }}>{stat.value}</div>
          </div>
        ))}
      </div>
      <p style={{ marginTop: '12px', marginBottom: 0 }}>
        <strong>Porcentaje de completitud:</strong> {porcentaje}%
      </p>
    </section>
  )
}

export default AlbumSummary
