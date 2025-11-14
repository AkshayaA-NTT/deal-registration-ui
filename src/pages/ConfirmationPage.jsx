import { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import { useSearchParams } from "react-router-dom";

export default function ConfirmationPage() {
  const [booking, setBooking] = useState(null);
  const [params] = useSearchParams();
  const id = params.get("booking_id");

  useEffect(() => {
    API.get(`/bookings/${id}`).then((res) => setBooking(res.data));
  }, []);

  if (!booking) return null;

  const meetingLink = `https://your-app.com/meeting/${id}`;

  return (
    <>
      <Navbar />
      <div className="pt-28 flex justify-center px-6">
        <div className="card w-full max-w-xl text-center">
          <h2 className="text-3xl font-bold text-green-600 mb-3">Booking Confirmed</h2>

          <p className="text-gray-700 mb-6">
            Your meeting has been successfully scheduled.
          </p>

          <div className="p-4 bg-gray-100 rounded-lg font-mono text-primary">
            {meetingLink}
          </div>
        </div>
      </div>
    </>
  );
}
