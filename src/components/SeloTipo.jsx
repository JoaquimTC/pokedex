import { TIPOS } from '../data/tipos'

export default function SeloTipo({ tipo, pequeno = false }) {
  const t = TIPOS[tipo]
  if (!t) return null
  return (
    <span
      className={`inline-flex items-center rounded-full font-bold ${t.claro ? 'text-tinta' : 'text-white'} ${
        pequeno ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      }`}
      style={{ background: t.cor }}
    >
      {t.nome}
    </span>
  )
}
