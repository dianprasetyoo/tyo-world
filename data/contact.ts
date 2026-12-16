/** Copy for the Contact section: a postcard the visitor writes and posts. */
export const contact = {
  status: "Gate open · say hello",
  intro:
    "Building something for the web or mobile, front to back? Write me a postcard about it. I'm happy to talk about frontend architecture, APIs, product work, or a seat on your team.",
  postcard: {
    greeting: "Hi Dian,",
    placeholder: "Tell me where you're headed and how I can help…",
    signOff: "See you on the route,",
  },
  /** What the trip is about. The choice becomes the email subject. */
  trips: [
    { id: "chapter", label: "A new chapter", subject: "A new chapter together" },
    { id: "project", label: "A project", subject: "A fullstack, web, or mobile project" },
    { id: "hello", label: "Just saying hi", subject: "Just saying hi" },
  ],
  sent: {
    title: "Postcard",
    body: "Your mail app has it ready, with everything you wrote. Press send there and it's on its way.",
  },
} as const;
