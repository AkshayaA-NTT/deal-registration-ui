import { http, HttpResponse } from "msw";

export const handlers = [
  // LOGIN
  http.post("/api/v1/auth/login", async () => {
    return HttpResponse.json({
      access_token: "dummy_token",
      token_type: "bearer",
    });
  }),

  // Registration
http.post("/api/v1/auth/register", async ({ request }) => {
  const data = await request.json();
  return HttpResponse.json({
    message: "User registered successfully",
    user_id: 123,
  });
}),


  // GET SPOCs
  http.get("/api/v1/spocs", () => {
    return HttpResponse.json([
      {
        spoc_id: 1,
        name: "James Wilson",
        expertise: "Cloud Architecture",
        specialization: "Azure Solutions",
        email: "james@company.com"
      },
      {
        spoc_id: 2,
        name: "Priya Kumar",
        expertise: "Data Security",
        specialization: "IAM",
        email: "priya@company.com"
      }
    ]);
  }),

  // Availability
  http.get("/api/v1/spocs/:id/availability", ({ params }) => {
    return HttpResponse.json({
      spoc_id: params.id,
      slots: [
        { slot_id: 101, start_time: "2025-01-10T10:00", end_time: "2025-01-10T10:30" },
        { slot_id: 102, start_time: "2025-01-10T11:00", end_time: "2025-01-10T11:30" }
      ]
    });
  }),

  // Create Client
  http.post("/api/v1/clients", () => {
    return HttpResponse.json({
      client_id: 5001,
      message: "Client created"
    });
  }),

  // Create Booking
  http.post("/api/v1/bookings", () => {
    return HttpResponse.json({
      booking_id: 9001,
      booking_status: "confirmed"
    });
  }),

  // Booking Details
  http.get("/api/v1/bookings/:id", ({ params }) => {
    return HttpResponse.json({
      booking_id: params.id,
      client_id: 5001,
      spoc_id: 1,
      slot_id: 101,
      meeting_type: "intro",
      booking_status: "confirmed",
      created_at: "2025-01-10T09:00",
    });
  })
];
