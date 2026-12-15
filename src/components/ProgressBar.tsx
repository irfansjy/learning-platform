type ProgressBarProps = {
  percent: number
  label?: string
  size?: 'sm' | 'md'
}

export function ProgressBar({ percent, label, size = 'md' }: ProgressBarProps) {
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-label={label ?? 'Progress'}
      className={`w-full overflow-hidden rounded-full bg-slate-200 ${size === 'sm' ? 'h-1.5' : 'h-2.5'}`}
    >
      <div
        className="h-full rounded-full bg-indigo-600 transition-[width] duration-300"
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}
