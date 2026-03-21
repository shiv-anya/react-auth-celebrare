export default function EventCard({ event, isActive, onClick }) {
  const formattedDate = new Date(event.date.seconds * 1000)
    .toISOString()
    .split("T")[0];
  return (
    <div
      onClick={() => onClick(event.id)}
      className={`p-4 border rounded cursor-pointer ${
        isActive ? "border-blue-500" : ""
      }`}
    >
      <img
        src={event.image}
        alt={event.name}
        className="w-full h-40 object-cover mb-2"
      />
      <h2 className="font-bold">{event.name}</h2>
      <p>{formattedDate}</p>
    </div>
  );
}
