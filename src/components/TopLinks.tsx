export function TopLinks() {
  return (
    <div className="flex justify-end gap-6 border-b border-gray-200 pb-3 text-sm">
      <a href="/" className="text-gray-700 underline hover:text-black">
        2025 List
      </a>
      <a href="/market-cap" className="text-gray-700 underline hover:text-black">
        Market Cap
      </a>
      <a href="#" className="text-gray-700 underline hover:text-black">
        Request Spreadsheet
      </a>
      <a href="#" className="text-gray-700 underline hover:text-black">
        Reprints
      </a>
    </div>
  );
}
