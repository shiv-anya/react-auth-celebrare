export default function Navbar({ onSearch, logout }) {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-100">
      <input
        type="text"
        placeholder="Search events..."
        onChange={(e) => onSearch(e.target.value)}
        className="border p-2 rounded w-1/2"
      />
      <button
        onClick={logout}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}