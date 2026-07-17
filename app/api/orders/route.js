import { NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const phone = (body.phone || "").trim();
  const service = (body.service || "").trim();
  const deviceDetails = (body.deviceDetails || "").trim();
  const budget = (body.budget || "").trim();

  if (!name || !email || !phone || !service) {
    return NextResponse.json(
      { error: "Name, email, phone, and service are required." },
      { status: 400 }
    );
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    return NextResponse.json(
      { error: "That email address doesn't look right." },
      { status: 400 }
    );
  }

  try {
    const supabase = getServiceClient();
    const { error } = await supabase.from("service_requests").insert({
      name,
      email,
      phone,
      service,
      device_details: deviceDetails,
      budget,
    });

    if (error) throw error;

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "We couldn't submit your request. Please try again." },
      { status: 500 }
    );
  }
}
