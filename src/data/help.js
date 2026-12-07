/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'IPTVHouse | Getting Started: Order, Login & First Setup',
    metaDescription: 'IPTVHouse getting started: choose a plan, receive your Xtream, M3U or MAG login, install a player and open 50,000+ channels in 4K. 24/7 WhatsApp help.',
    intro: 'Everything for day one, from choosing a plan to watching the first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How ordering works',
        body: [
          'Pick your screens and plan length on the [pricing page](/pricing/) or fill in the [order form](/order/). Both open WhatsApp with your choice already written, so all that is left is pressing send.',
          'A member of the team replies in the chat, confirms the price and the payment method, then switches your line on. This website never takes a payment.',
        ],
      },
      {
        slug: 'what-you-receive',
        title: 'Which login you receive',
        body: [
          'You get one of three login types: an **Xtream Codes** login (server address, username, password), an **M3U playlist link**, or a **MAG portal** address for MAG boxes.',
          'Most current players prefer Xtream Codes because it brings the channel groups, the TV guide and the on-demand library in together. The [login types guide](/support/getting-started/#what-you-receive) compares all three.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'IPTVHouse plays in third-party player apps. The right one depends on your device, so the team suggests a player that works well on your model right now.',
          'After installing it, follow the [guide for your device](/installation/). You can put the player on several devices; your plan decides how many can stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Type the details exactly as we sent them. Logins are case sensitive, and a trailing space causes an error. The first sync downloads the channel list and the guide, which can take a minute or two.',
          'Afterwards, add the channels you watch every day to your favourites so they show up first.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and the channels you would like to test. It opens WhatsApp with your answers ready to send.',
          'The team replies with trial access in the chat. It costs nothing, and you only choose a plan if you are happy. The [plan guide](/blog/choose-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'IPTVHouse | Troubleshooting: Buffering, Login & Guide Fixes',
    metaDescription: 'IPTVHouse troubleshooting: quick fixes for buffering, a rejected login, an empty TV guide, a channel that will not play and apps that keep closing. 24/7 WhatsApp help.',
    intro: 'Quick fixes for the problems we see most often. If none of them works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, then try a network cable instead of Wi-Fi. Pause downloads, game updates and other streams in the house.',
          'Also check that you are inside the screen limit of your plan: a phone or a second TV left playing counts too. The [buffering article](/blog/fix-iptv-buffering/) goes through every check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player rejects the login',
        body: [
          'Type the details again by hand. Watch for capital letters, the number 0 against the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send a photo of it to the [team](/contact/). We can check your line and send the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is empty',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Look for “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'Some players load the guide only with an Xtream Codes login. If you use an M3U link, ask whether another login type would help. The [EPG help article](/support/troubleshooting/#empty-guide) has more detail.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'A single channel will not play',
        body: [
          'Open two or three other channels. If they work, the trouble is limited to that one channel, so send us its exact name and group.',
          'If nothing plays at all, restart the player and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free up some storage. On a Firestick, a full stick is the usual reason.',
          'If it still crashes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'IPTVHouse | Billing Help: Renewals, Extra Screens & Refunds',
    metaDescription: 'IPTVHouse billing help: how renewals, extra screens and the 5-day refund window work. Plans start at $35 for 1 to 3 screens and never renew by themselves.',
    intro: 'Renewals, upgrades, refunds and keeping your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans do not renew automatically, because this website stores no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding one more screen',
        body: [
          'Need another screen? Send your current plan details to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault stops you from watching and support cannot fix it within 5 days of purchase, you can request a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is for your own household. Do not post it online or pass it to people outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
