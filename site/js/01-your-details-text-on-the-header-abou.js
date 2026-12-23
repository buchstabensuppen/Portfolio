/* YOUR DETAILS. Text on the header, About and Contact. */
window.SITE = {
  name: "Stephanie Lüscher",
  role: "Independent Art Director & Designer",
  cities: "Amsterdam / Zurich",
  signature: "Pocket-sized creative department.",

  /* Leave href empty ("") while a detail is a placeholder: it shows as text, not as a link. */
  contact: [
    { label: "Email",     value: "stephanie.luescher@icloud.com", href: "mailto:stephanie.luescher@icloud.com" },  // "mailto:you@domain.com"
    { label: "Phone",     value: "+41 79 963 18 17", href: "tel:+41799631817" },
    { label: "Instagram", value: "@buchstabensuppen", href: "https://www.instagram.com/buchstabensuppen/" },  // "https://instagram.com/…"
    { label: "LinkedIn",  value: "LinkedIn", href: "https://www.linkedin.com/in/stephanie-l%C3%BCscher-494293aa/" }
  ],

  /* 30-minute booking. Paste your Calendly or Google Calendar booking link over the placeholder. */
  booking: {
    url: "https://calendly.com/your-name/30min",
    title: "Two dots. One conversation.",
    text: "Something in mind? Or just curious to meet? I’m always up for a good conversation.",
    button: "Let’s have tea. Or a beer.",
    note: "Free, 30 minutes."
  },

  /* The last project in the grid is always the next one. It is also the Contact page (#contact). */
  next: {
    slug: "contact",
    tiles: { small: "Untitled." },
    invite: "Let’s give it a name.",
    label: "Project / Next",
    title: "Small talk",
    client: "You",
    discipline: "Yours to choose",
    year: "Next",
    intro: "No images yet, no result, no deadline. Just room for an idea. This is the last project in the portfolio and the first one we could make together.",
    possibilities: {
      idea:   { title: "Tell me about your idea.", text: "Half a thought is enough to start with.", button: "Write to me" },
      coffee: { title: "Make time for tea or a beer." },          // text and button come from "booking" above
      pocket: { title: "Put me in your pocket.", text: "My entire portfolio, small enough to take with you.", button: "Open the Pocket edition" }
    }
  },

  /* The three dots at the foot of every page. */
  dots: {
    small: "Starting small?",       // opens the booking link, or an email until you have one
    medium: "Got big plans?",       // opens an email
    big: "No brief too big. No question too small."
  },

  /* About: your photo. Put the file in media/ and change "src". */
  portrait: { src: "media/placeholders/portrait.svg", ratio: "4:5", alt: "Photo of Stephanie to come" },

  /* About: Expertise */
  expertise: [
    ["Campaigns & Content", "From one key visual to integrated campaigns across film, social, digital, print and physical spaces."],
    ["Art Direction", "Photography, film, casting, styling, set design, illustration, motion and building the right team to bring an idea to life."],
    ["Brand & Visual Identity", "Identity concepts, visual systems, typography, colour, imagery, guidelines and everything needed to make a brand recognisable and coherent."],
    ["Creative AI", "Using emerging tools as part of concepting, image-making and production. Not as an idea in itself, but as another way to make good ideas possible."],
    ["Graphic Design", "Editorial, print, digital, social, outdoor, packaging and all the details that turn an idea into something tangible."]
  ],
  configurations: "One creative lead. Many possible configurations.",

  /* The blades of “What does your idea need?” */
  needs: ["Concept","Campaign","Copywriting","Film","Branding","Strategy","Photography","Digital"],

  /* The knife that opens both ways, on About. */
  knife: {
    Thinking: ["Question","Strategy","Concept"],
    Making:   ["Design","Direction","Production"]
  },

  /* The pocket portfolio PDF (print pocket.html to remake it). */
  pocketPdf: "media/Stephanie-Luescher-Pocket-edition.pdf",

  /* Small lines of copy. */
  copy: {
    loading: "Unfolding an idea.",
    download: "Pocket edition",
    top: "Fold it back up.",
    pocket: "A pocket-sized creative department."
  },

  /* The dot in the header steps through these. */
  openingLines: ["Pocket-sized creative department.","Small when small is smarter.","Big when the idea needs it.",
    "One good brain and a laptop.","Different tools for different jobs."],

  /* “Curious?” Tag projects in projects.js with the keys: curious: ["favourites","small"]. "surprise" opens any project. */
  curious: [
    { key: "surprise", text: "Surprise me.", note: "A random project" },
    { key: "favourites", text: "My personal favourites.", note: "My own curated selection" },
    { key: "unusual", text: "A little out of the ordinary.", note: "Unconventional concepts" },
    { key: "fresh", text: "Fresh out of the pocket.", note: "Recent work" }
  ],

  about: [
    { lead: "Pocket-sized creative department." },
    { p: "I’m Stephanie and work between Amsterdam and Zurich. I’m a Designer when making, an Art Director when shaping and a Creative Director when leading." },
    { p: "I turn complicated things into simple ideas, and simple ideas into things people see, understand and remember. Sometimes that becomes a campaign. Sometimes an identity, a film, a visual world, or something else entirely." },
    { p: "For clients small and big. And projects that have a habit of changing size along the way." },
    { lead: "Small when small is smarter. Big when the idea needs it." },
    { p: "I like big ideas, minus the big setup. I work independently, but not necessarily alone. I start with what the project needs, then bring in the right people. Copywriter, strategist, photographer, filmmaker, developer, illustrator, stylist, sound designer. Different tools for different jobs." },
    { p: "Sometimes it takes ten people. Sometimes one good brain and a laptop will do." },
    { p: "The idea decides the size. One creative lead from first thought to final result. With a collective that can grow, shrink and shapeshift around the project." },
    { p: "Basically, a creative Swiss pocket knife." }
  ],

  disciplines: ["Art Direction","Design","Strategy","Copywriting","Photography","Film",
                "Illustration","Development","Styling","Sound Design"]
};
