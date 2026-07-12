interface EmptyStateProps {
  icon: string
  title: string
  description: string
  action?: {
    label: string
    href: string
  }
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="text-center py-16 bg-[#121212] rounded-xl border border-white/5">
      <div className="text-4xl mb-4 opacity-30">{icon}</div>
      <h3 className="text-lg text-white font-medium mb-2">{title}</h3>
      <p className="text-gray-500 text-sm">{description}</p>
      {action && (
        <a
          href={action.href}
          className="inline-block mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors"
        >
          {action.label}
        </a>
      )}
    </div>
  )
}
