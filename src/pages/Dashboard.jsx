import { useEffect, useState, useMemo } from "react";
import { useAuth } from "../context/AuthContext";
import { fetchEvents } from "../services/firestore";
import Navbar from "../components/Navbar";
import EventCard from "../components/EventCard";

export default function Dashboard() {
  const { logout } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeId, setActiveId] = useState(localStorage.getItem("lastEvent"));

  useEffect(() => {
    const load = async () => {
      const data = await fetchEvents();
      console.log(data);
      setEvents(data);
      setLoading(false);
    };
    load();
  }, []);

  const filteredEvents = useMemo(() => {
    return events.filter((e) =>
      e.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, events]);

  const handleClick = (id) => {
    localStorage.setItem("lastEvent", id);
    setActiveId(id);
  };

  return (
    <div>
      <Navbar onSearch={setSearch} logout={logout} />

      {!loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              isActive={activeId === event.id}
              onClick={handleClick}
            />
          ))}
        </div>
      ) : (
        <div className="py-4 text-center">Loading events...</div>
      )}
    </div>
  );
}
