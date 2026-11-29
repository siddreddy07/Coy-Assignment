type EmptyStateProps = {
  title: string
  message: string
  // anything extra to show below the message, such as a button
  children?: React.ReactNode
}

export function EmptyState({ title, message, children }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-3xl border-2 border-ink bg-lilac px-6 py-12 text-center shadow-[4px_4px_0_var(--color-ink)]">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="text-grey">{message}</p>
      {children}
    </div>
  )
}
