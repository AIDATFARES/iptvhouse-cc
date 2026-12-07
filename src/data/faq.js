export const faqCategories = [
  {
    id: 'basics',
    title: 'About IPTVHouse',
    items: [
      { q: 'What is IPTVHouse?', a: 'IPTVHouse is an IPTV subscription service. Instead of a dish or a cable box, your television channels and an on-demand library arrive over your home broadband and play in an app on your TV, stick, phone or computer. You enter one login and the whole line-up opens. Each popular device has its own [install guide](/installation/).' },
      { q: 'Is it written IPTVHouse or IPTV House?', a: 'Both are correct and people type it either way, along with IPTV house, House IPTV and IPTVhouse. The service is the same. We write the name as one word, IPTVHouse, because that is how most people search for it, and searching any of the other spellings brings you to the same website.' },
      { q: 'What is included in a plan?', a: 'Every plan unlocks 50,000+ live channels and 200,000+ films and series, grouped by country and category, in 4K and Full HD, with a TV guide (EPG). The [channels page](/channels/) shows how the line-up is laid out.' },
      { q: 'Do I need a satellite dish, an aerial or a set-top box?', a: 'No. IPTV House runs only over the internet. You need a [compatible device](/devices/), a player app and the login we send you.' },
      { q: 'Is there a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can judge the picture on your own TV and connection before paying.' },
      { q: 'Where does IPTVHouse work?', a: 'The service is built for homes in the USA, Canada and Europe, and the line-up carries channels from all over the world. Living elsewhere? [Ask the team](/contact/) first and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a subscription run?', a: 'You can choose 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) lists every price next to its cost per month.' },
      { q: 'What counts as a screen?', a: 'One screen is one device playing at a given moment. You may install the app on as many devices as you want; the plan decides how many of them can stream together.' },
      { q: 'Does a two-screen plan cost less than two single ones?', a: 'It does. Two screens cost 10% less than two separate one-screen plans of the same length, so a shared household gets a better price.' },
      { q: 'Can I add a screen or renew later?', a: 'Normally yes. [Contact us](/contact/) with your plan details and the team explains how to add a screen or renew.' },
      { q: 'Does my plan renew by itself?', a: 'No. This site keeps no card details, so nothing renews automatically. You decide when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'What devices does it run on?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the [devices page](/devices/) for details.' },
      { q: 'Which player app should I use?', a: 'It depends on your device. When you order, the team suggests a player that works well on your model, and the [login types guide](/support/getting-started/#what-you-receive) explains what each kind of app needs.' },
      { q: 'Can I watch while travelling?', a: 'Yes. Your login works on any internet connection, at home or away, as long as you stay within the number of screens on your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How do I receive my login?', a: 'After your order is confirmed, the team sends Xtream Codes details, an M3U playlist link or a MAG portal address in WhatsApp. The [login types guide](/support/getting-started/#what-you-receive) compares them.' },
      { q: 'Is setting it up hard?', a: 'No. Install a player, type in your details and wait for the first load. Each [guide](/installation/) takes a few minutes, and the team can walk you through it live if you prefer.' },
      { q: 'Does it have a TV guide?', a: 'Yes. The EPG is included and shows in apps that support it, with what is on now and next. The [EPG help article](/support/troubleshooting/#empty-guide) explains how guides work.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or order form](/order/). The team confirms payment options and activates your line in the chat. This website never takes payments.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault prevents you from watching and the team cannot solve it within 5 days of purchase, you can ask for a refund. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast should my internet be?', a: 'As a rule of thumb, about 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable is steadier than Wi-Fi. The [buffering article](/blog/fix-iptv-buffering/) goes through every check.' },
      { q: 'One channel will not open. What should I do?', a: 'Try two other channels to see whether it is your connection, restart the app, then [send us the channel name](/contact/). More fixes are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'At any time. People answer WhatsApp messages 24/7 about installation, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[5 - 1].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial cost anything?', a: 'No. Trying IPTVHouse is free and you never give card details. Test access arrives in a WhatsApp message from the team.' },
  { q: 'What should I look at during the trial?', a: 'Check live channels, the TV guide and the picture on your own device and line. Name the channels that matter most in the form, and see the [plan guide](/blog/choose-iptv-plan/) for other things worth testing.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you like what you saw, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Choose “MAG portal” in the form, then send the MAC address printed under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit is one month of service for one client connection. A 12-month single-screen line takes 12 credits; a 3-month two-screen line takes 6.' },
  { q: 'Who decides my clients’ prices?', a: 'You do. Charge what suits your market. The [profit calculator](/reseller/#calculator) gives a quick margin estimate.' },
  { q: 'How do I get access to the panel?', a: 'Choose a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before I buy credits?', a: 'Yes. Ask for a demo on WhatsApp and the team shows you how lines are created and renewed.' },
  { q: 'Who looks after my clients?', a: 'You are the first contact for your clients. IPTVHouse supports you, the reseller, on WhatsApp 24/7, and your clients can use the free public [install guides](/installation/).' },
];
