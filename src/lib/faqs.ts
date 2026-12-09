/** Plain-answer questions, shown on the page and sent to search and AI engines as FAQPage data. Every answer must match the site. */
export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  {
    q: "What does Studio Sammii do?",
    a: "Studio Sammii is an independent creative technology studio in London run by Sammii Kellow. It designs and builds websites, interactive experiences, motion graphics, data visualisation, generative design and AI-powered products for businesses, brands and agencies.",
  },
  {
    q: "How much does a website cost?",
    a: "Small business website packages have fixed scopes and price ranges: a one page refresh is £350 to £550, a booking and shop fix is £600 to £900, and a small site rebuild is £1,200 to £1,800. Bigger or bespoke projects are scoped and priced as a written proposal after a short conversation.",
  },
  {
    q: "Does the studio work with agencies?",
    a: "Yes. The studio works with creative agencies, branding studios and design consultancies as a specialist design engineering and creative technology partner, on single projects or on retainer, including white-label development where the agency wants it.",
  },
  {
    q: "Where is the studio based and who can it work with?",
    a: "The studio is based in London and works remotely with clients anywhere, or on site where that suits the project.",
  },
  {
    q: "How do I start a project?",
    a: "Use the contact form or email hello@sammii.dev with the goal, audience and timeline. Replies come within one working day, followed by a short call and a written proposal before any work starts.",
  },
];

export const servicesFaqs: Faq[] = [
  {
    q: "What is the difference between a website package and a bespoke commission?",
    a: "A website package has a fixed scope and a stated price range, for small businesses that want a better site quickly. A bespoke commission is custom work such as an interactive experience, data visualisation or AI product, scoped and priced as a written proposal.",
  },
  {
    q: "Is there a deposit?",
    a: "Fixed-scope projects can take a £500 deposit to secure a start date, which is deducted from the final invoice. Enquiries for packages, bespoke work, agencies and contract roles do not need one.",
  },
  {
    q: "Do you take contract or permanent roles?",
    a: "Yes. Sammii is available for contract design and product engineering work, and for the right permanent role, alongside running the studio.",
  },
];
