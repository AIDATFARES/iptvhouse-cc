import { devices } from './devices';

/**
 * Setup guides, one per supported device.
 * The steps are app-neutral on purpose: the IPTVHouse team tells each customer
 * which login type applies (Xtream Codes, M3U playlist or MAG portal) and which
 * player currently runs best on their hardware.
 */

const loginStep = {
  title: 'Type in your IPTVHouse login',
  body: 'Pick the [login type](/support/getting-started/#what-you-receive) that matches the message we sent: Xtream Codes (server address, username, password) or an M3U playlist link. Enter the values by hand and slowly. Logins are case sensitive, and one extra space after the password is the most common reason for a “login failed” message.',
};

const firstLoadStep = {
  title: 'Let the first load finish, then star your favourites',
  body: 'The first time you sign in, the app downloads the whole channel list and the TV guide, which can take a minute or two. When it is done, open a group, play a channel and add the ones you watch most to your favourites so they stay at the top.',
};

const sharedRequirements = [
  'An active IPTVHouse plan or free trial and the login details we sent you on WhatsApp',
  'A steady internet connection (on a TV, a network cable is more stable than Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app says my login is wrong',
    a: 'Type the details instead of pasting them. Check capital letters, the number 0 against the letter O, and make sure the server address starts with “http://” and ends with its port. If it is still refused, send us a screenshot from the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or buffer',
    a: 'Restart the device and the router, use a cable if you can and pause large downloads on the same network. Also check that you are inside the screen limit of [your plan](/pricing/). The [buffering article](/blog/fix-iptv-buffering/) walks through each step.',
  },
  {
    q: 'The TV guide is blank',
    a: 'Guide data sometimes arrives a few minutes after the first sign-in. If it stays empty, look for “Refresh EPG” or “Update guide” in the app settings. The [EPG help article](/support/troubleshooting/#empty-guide) and the [troubleshooting page](/support/troubleshooting/) have more fixes.',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick turns almost any TV that has an HDMI port into an IPTVHouse screen. You download one player from the Amazon Appstore, enter your [login](/support/getting-started/#what-you-receive) once and the channel list is waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Open Find and choose Search', body: 'From the Fire TV home screen, move to Find and select Search. You can also hold the microphone button on the remote and say the name of the player our team suggested.' },
      { title: 'Download the player', body: 'Open the app page, press Get or Download and wait until the button changes to Open. If you are unsure which player to choose, [ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself down', a: 'Go to Settings → Applications → Manage Installed Applications, choose the player, then pick Clear cache and Force stop. Restart the stick from Settings → My Fire TV → Restart. A stick that is almost full is the usual culprit, so delete apps you no longer use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, along with Chromecast with Google TV and the NVIDIA Shield, install players straight from Google Play. Once you are signed in, IPTVHouse feels like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'On Google TV, go to the Apps tab and choose Search for apps. On older Android TV models, start the Google Play Store from the row of apps.' },
      { title: 'Install the player', body: 'Search for the player our team recommended (the [getting started page](/support/getting-started/) names current options), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on its start screen', a: 'Open Settings → Apps, select the player and clear its cache and data. Restart through Settings → System → Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have their own app store with several IPTV players. Some ask for your IPTVHouse login on the TV itself; others show a device code that you register on the player’s website. [LG owners](/installation/lg-tv/) take a very similar path.',
    requirements: ['A Samsung Smart TV (Tizen) connected to the internet and signed in to a Samsung account'],
    steps: [
      { title: 'Find Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifying glass to search for the player named by our team.' },
      { title: 'Install and launch it', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, write it down for the next step.' },
      { title: 'Register the TV or sign in', body: 'For apps that use a device code, open the player’s website on a phone or computer, enter the code and add your IPTVHouse M3U link or Xtream details there. Other apps accept the login directly on the TV. You can also send the code to the [IPTVHouse team](/contact/) and we will check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'I cannot find the player in the store', a: 'App lists differ by country and model year. Ask us for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and the LG Content Store. Install a player from there and IPTVHouse plays directly on the TV with no extra box. The steps are close to the ones for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press the Home button on the Magic Remote and open the LG Content Store (it is simply called Apps on some models).' },
      { title: 'Install the player', body: 'Search for the player we recommended, choose Install and start it from the launcher bar once it has finished.' },
      { title: 'Register the TV or sign in', body: 'If the app shows a MAC address or device key, register it on the player’s website together with your IPTVHouse playlist. Otherwise type your login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks choppy', a: 'Switch off TruMotion (motion smoothing) in the picture settings and use a network cable if possible. The [buffering article](/blog/fix-iptv-buffering/) explains why wired connections hold up better.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, IPTVHouse runs in an App Store player controlled with the Siri Remote, which gives one of the tidiest lounge setups. Guides for all other devices are in the [setup guide hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K running a current tvOS'],
    steps: [
      { title: 'Launch the App Store', body: 'From the home screen, open the App Store and choose Search.' },
      { title: 'Download the player', body: 'Look up the player we suggested, select Get and open it when the download is done.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings → System → Restart. If that does not help, delete and reinstall the app, and [tell us](/contact/) if it happens again.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It loads IPTVHouse from a portal that recognises the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#what-you-receive) for you to enter in the settings.',
    requirements: ['A MAG box connected to your TV and to the internet', 'The MAC address on the sticker under the box (it usually starts with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Copy the MAC address from the sticker and message it to IPTVHouse [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Enter the portal', body: 'Name Portal 1 “IPTVHouse”, type the portal URL exactly as we sent it and press OK to save.' },
      { title: 'Restart the box', body: 'Choose Restart portal, or unplug the box for ten seconds. The IPTVHouse channel list opens as the box starts up.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears at start-up', a: 'Compare the MAC address you sent with the sticker one character at a time, check the portal URL for typos and restart. The [login types guide](/support/getting-started/#what-you-receive) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With a player from the App Store, IPTVHouse comes along on your iPhone or iPad: into the kitchen, the garden or a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad running a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon inside the app, or open Control Centre and pick Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Go to Settings → Mobile Data (Cellular) and allow the player to use data. Live TV uses a lot, so the [buffering article](/blog/fix-iptv-buffering/) has tips for keeping it down.' },
    ],
  },
  android: {
    intro: 'Google Play has many IPTV players for Android phones and tablets, which means IPTVHouse goes wherever you have a [reliable connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Get a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during playback to send the channel to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can use a dedicated IPTV player from the Microsoft Store, or open your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) follows nearly the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#what-you-receive) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays one channel only', a: 'Open View → Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch IPTVHouse in a native player from the Mac App Store or open the playlist in VLC, in the same way as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac running a recent macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: 'In an IPTV player, enter your IPTVHouse login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#what-you-receive) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS will not let the app open', a: 'Apps from outside the App Store may need approval in System Settings → Privacy & Security. Download only from the App Store or the developer’s own website, and [ask us](/contact/) if you are in doubt.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player is best on ${d.short}?`,
          a: 'Player apps change often, so the [IPTVHouse team](/contact/) recommends one that works well on your exact model at the moment. Message us on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Put the player on every device you own. How many of them can stream together is set by the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
