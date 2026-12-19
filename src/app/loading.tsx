export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#000000]/85 backdrop-blur-[2px]" aria-live="polite" aria-busy="true">
      <div className="w-7 h-7 rounded-full border-2 border-[#142B59] border-t-[#1677FF] animate-spin" />
      <span className="sr-only">Loading...</span>
    </div>
  );
}
