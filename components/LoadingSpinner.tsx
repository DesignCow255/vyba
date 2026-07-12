export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="relative">
        <div className="w-12 h-12 border-3 border-white/10 border-t-blue-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[10px] text-gray-500 font-medium tracking-widest animate-pulse">VYBA</span>
        </div>
      </div>
    </div>
  )
}
