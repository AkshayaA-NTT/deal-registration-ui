import { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function SpocSelectionPage() {
  const [spocs, setSpocs] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [selectedSpoc, setSelectedSpoc] = useState(null);

  const [params] = useSearchParams();
  const client_id = params.get("client_id");
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/spocs").then((res) => setSpocs(res.data));
  }, []);

  async function loadAvailability(id) {
    setSelectedSpoc(id);
    const res = await API.get(`/spocs/${id}/availability`);
    setAvailability(res.data.slots);
  }

  async function book(slot_id) {
    const res = await API.post("/bookings", {
      client_id,
      spoc_id: selectedSpoc,
      slot_id,
      meeting_type: "intro_call",
    });
    navigate(`/confirmation?booking_id=${res.data.booking_id}`);
  }

  return (
    <>
      <Navbar />
      <div className="pt-28 px-6 max-w-7xl mx-auto">
        <h2 className="section-title">Select a SPOC</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {spocs.map((s) => (
            <div key={s.spoc_id} className="card hover:shadow-lg transition">
              <h3 className="text-lg font-semibold">{s.name}</h3>
              <p className="text-gray-600">{s.expertise}</p>
              <p className="text-gray-500 text-sm">{s.specialization}</p>

              <button
                className="btn btn-primary mt-4"
                onClick={() => loadAvailability(s.spoc_id)}
              >
                Check Availability
              </button>
            </div>
          ))}
        </div>

        {availability.length > 0 && (
          <div className="mt-10">
            <h3 className="text-xl font-semibold mb-3">
              Available Slots
            </h3>

            <div className="space-y-3 max-w-md">
              {availability.map((slot) => (
                <button
                  key={slot.slot_id}
                  onClick={() => book(slot.slot_id)}
                  className="btn btn-primary w-full flex justify-between px-5"
                >
                  <span>{slot.start_time}</span>
                  <span>→</span>
                  <span>{slot.end_time}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
