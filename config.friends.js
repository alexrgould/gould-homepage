// Config for the friends site: any friend's family can start their own family
// here. Copy this file over config.js in the friends copy of the repo.
// Nothing here is secret: API keys live on the Cloudflare Workers.
window.APP_CONFIG = {
  // '' so each family enters its own name in Settings.
  familyName: '',

  // true: the setup screen offers "Start a new family".
  allowNewFamilies: true,

  // Keeps this site's saved data and families separate from the personal site,
  // which shares the same web address.
  storagePrefix: 'friends:',
  familiesCollection: 'friendFamilies',

  // Firebase project that stores each family's data (web config, not secret).
  // Each family's data is kept under its own family code.
  firebase: {
    apiKey: "AIzaSyAiVqsHb1IvnAbYP4uE--9f-bFWl1ScweE",
    authDomain: "family-home-page.firebaseapp.com",
    projectId: "family-home-page",
    storageBucket: "family-home-page.firebasestorage.app",
    messagingSenderId: "91303889241",
    appId: "1:91303889241:web:666bfbc65e54370ea3a448"
  },

  // Google Calendar and Sonos sign-in use the same setup as the personal site.
  // Each person signs in with their own account and sees only their own data.
  googleClientId: '91303889241-23dfcrg1g0tc7f1p1bgc9p8p9htq40cd.apps.googleusercontent.com',
  sonosClientId: '1acc19d7-1e49-482d-a3e0-06da4e240dcf',
  connectWorkerUrl: 'https://claude-proxy.alex-r-gould.workers.dev',
  // Sonos allows one return address per key: sign in through the personal site's
  // registered address, which passes the sign-in back to this site.
  sonosRedirectUri: 'https://alexrgould.github.io/gould-homepage/',

  // No shared AI: each family can add its own Anthropic key (or Worker) in Settings.
  aiWorkerUrl: '',

  // No oven on the friends site.
  ovenWorkerUrl: '',

  // No pre-filled parenting approach; each person writes their own in Settings.
  defaultPhilosophy: '',
};
