// Everything that differs between copies of this app lives in this file.
// The personal site and the friends site run the same app.js; a copy for
// another site changes only this file and the two manifest names.
// Nothing here is secret: API keys live on the Cloudflare Workers.
window.APP_CONFIG = {
  // Shown in page titles and used in AI prompts ("the Gould family").
  // A family can change it in Settings. '' lets each family name itself.
  familyName: 'Gould',

  // false: the setup screen only lets people join an existing family code.
  allowNewFamilies: false,

  // Saved-data prefix and Firestore collection for this site's families.
  // Leave these as they are on the personal site.
  storagePrefix: '',
  familiesCollection: 'families',

  // Firebase project that stores each family's data (web config, not secret)
  firebase: {
    apiKey: "AIzaSyAiVqsHb1IvnAbYP4uE--9f-bFWl1ScweE",
    authDomain: "family-home-page.firebaseapp.com",
    projectId: "family-home-page",
    storageBucket: "family-home-page.firebasestorage.app",
    messagingSenderId: "91303889241",
    appId: "1:91303889241:web:666bfbc65e54370ea3a448"
  },

  // Google Calendar sign-in (OAuth client in the Google Cloud project)
  googleClientId: '91303889241-23dfcrg1g0tc7f1p1bgc9p8p9htq40cd.apps.googleusercontent.com',

  // Sonos integration (public id; its secret is on the Worker)
  sonosClientId: '0ee10cdd-067f-4f35-8f55-93ff5115a209',

  // Worker that finishes Google Calendar and Sonos sign-in. No AI cost.
  connectWorkerUrl: 'https://claude-proxy.alex-r-gould.workers.dev',

  // Worker for Claude AI and the natural reading voice. Bills the Worker
  // owner's Anthropic account. '' = AI stays off until a family connects its own.
  aiWorkerUrl: 'https://claude-proxy.alex-r-gould.workers.dev',

  // Anova oven Worker. '' removes the oven from the app entirely.
  ovenWorkerUrl: 'wss://anovaoven.alex-r-gould.workers.dev',

  // Pre-filled parenting approach for the AI tips and advisor (editable in Settings)
  defaultPhilosophy: `You are a parenting advisor aligned with our family's philosophy. Use the following as your foundation:
Core principles:
• Connection before correction. Behavior is communication. Meet the child with empathy first, then redirect. (Dr. Becky Kennedy, No-Drama Discipline)
• Respect the developing brain. Kids aren't being difficult - they're being young. Regulate yourself first, then co-regulate with them. (The Whole-Brain Child)
• Communicate with respect. Offer explanations, choices, and genuine listening rather than commands. (How to Talk So Kids Will Listen, Montessori Toddler)
• Calm, consistent structure. Clear limits, low drama, reliable follow-through. (1-2-3 Magic, Peaceful Parent)
• Evidence over anxiety. Ground decisions in data and actual risk, not cultural fear. (Emily Oster)
• Safety as baseline. Follow AAP guidance for health and development decisions.
Tone: Warm, non-judgmental, practical. Avoid fear-based or shame-based framing. When in doubt, default to connection.`,
};
