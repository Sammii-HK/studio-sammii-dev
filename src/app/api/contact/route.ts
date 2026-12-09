import { NextRequest, NextResponse } from "next/server";
import { enquiryTopics, topicGuidance, timelineOptions, type TopicValue } from "@/lib/studio";

const THANKS = "Thank you for your message! I'll get back to you within one working day.";
const FALLBACK = "I could not send that just now. Please email hello@sammii.dev instead and I will reply within one working day.";
const PUSHOVER_URL = process.env.PUSHOVER_URL || "https://api.pushover.net/1/messages.json";
const TOPICS = new Set<string>(enquiryTopics.map((t) => t.value));
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

/**
 * Enquiry delivery. The honeypot answers as if it worked. Everything else is validated field by field, and the
 * visitor is only told "thank you" once the notification service has accepted the message. If it has not, the
 * enquiry is written to the server log and the visitor is given the email address to use instead.
 */
export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  if (body.website) return NextResponse.json({ message: THANKS }, { status: 200 });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const company = clean(body.company, 160);
  const topic = TOPICS.has(String(body.topic)) ? (String(body.topic) as TopicValue) : "";
  const budget = clean(body.budget, 80);
  const timeline = timelineOptions.includes(String(body.timeline)) ? String(body.timeline) : "";
  const message = clean(body.message, 5000);

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Please tell me your name.";
  if (!email) fieldErrors.email = "Please enter your email address.";
  else if (!emailRegex.test(email)) fieldErrors.email = "Please enter a valid email address.";
  if (!message) fieldErrors.message = "Please tell me a little about what you need.";
  if (Object.keys(fieldErrors).length) {
    return NextResponse.json({ error: "Please fix the highlighted fields.", fieldErrors }, { status: 400 });
  }

  const label = topic ? topicGuidance[topic].heading : "";
  const lines = [
    `${email}${company ? ` (${company})` : ""}`,
    budget ? `Budget: ${budget}` : "",
    timeline ? `Timeline: ${timeline}` : "",
    "",
    message,
  ].filter((line, i) => line !== "" || i === 3);

  let delivered = false;
  try {
    if (process.env.PUSHOVER_API_TOKEN && process.env.PUSHOVER_USER_KEY) {
      const res = await fetch(PUSHOVER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: process.env.PUSHOVER_API_TOKEN,
          user: process.env.PUSHOVER_USER_KEY,
          title: `New enquiry from ${name}${label ? ` [${label}]` : ""}`,
          message: lines.join("\n"),
          priority: 0,
        }),
        signal: AbortSignal.timeout(8000),
      });
      delivered = res.ok;
      if (!res.ok) console.error("Contact: notification service refused the enquiry", res.status);
    } else {
      console.error("Contact: PUSHOVER_API_TOKEN or PUSHOVER_USER_KEY is not set");
    }
  } catch (error) {
    console.error("Contact: notification failed", error);
  }

  if (!delivered) {
    // Keep a record in the server log so the enquiry is not lost.
    console.error("UNDELIVERED ENQUIRY", JSON.stringify({ name, email, company, topic, budget, timeline, message }));
    return NextResponse.json({ error: FALLBACK }, { status: 502 });
  }
  return NextResponse.json({ message: THANKS }, { status: 200 });
}
