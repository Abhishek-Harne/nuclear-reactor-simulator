interface Option {
  id: string
  name: string
}

interface Props {
  options: Option[]
  selected: string
  onSelect: (id: string) => void
  disabled?: boolean
}

export default function SelectorPills({ options, selected, onSelect, disabled }: Props) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <button
          key={o.id}
          disabled={disabled}
          onClick={() => onSelect(o.id)}
          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors border ${
            selected === o.id
              ? 'bg-cyan-400/20 border-cyan-400/60 text-cyan-200'
              : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
          } ${disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
        >
          {o.name}
        </button>
      ))}
    </div>
  )
}
