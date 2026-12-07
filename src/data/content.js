/** Marketing content blocks. Every claim in this file must stay accurate for IPTVHouse (also written IPTV House). */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league by league', text: 'Weekend rounds, midweek cup ties and international fixtures, each one listed in the guide before kick-off so nobody has to hunt for the right channel.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NHL, NBA, MLB and NFL', text: 'Sports networks plus game-by-game channels in the North American packages, so one fixture is easy to spot among a full evening of games.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and fight nights', text: 'Grand prix weekends, qualifying and paddock interviews, boxing cards and MMA events, grouped together for the days they air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A big film library', text: 'Recent releases, old favourites and genre collections among 200,000+ films and series, with artwork and a short description on each title.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Whole series, season by season', text: 'Episodes sit under their season, so a new show starts at the pilot and an old one picks up exactly where you stopped.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'Ultra HD sections', text: '4K channels and titles have their own groups, with Full HD copies beside them for slower connections or older screens.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News that never stops', text: 'National and international news channels on air all day, from the morning bulletin to live coverage when something breaks.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Big networks and their regional stations grouped by city, each row showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, music and lifestyle', text: 'Travel, cooking, nature, reality and music channels for the evenings without a big match on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Kids’ channels', text: 'Cartoon channels sit in their own group, and most player apps let you hide adult sections behind a PIN.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family film nights', text: 'Animated features and family-friendly films in the on-demand library, ready for a wet Sunday afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV from home, wherever home is', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, so bilingual households can watch in both languages.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 1, 2 or 3 screens and a 3, 6 or 12-month term on the [pricing page](/pricing/). Not sure yet? Ask for a [free trial](/free-trial/) first.', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Message us on WhatsApp', text: 'Your choice opens as a ready-written message. Once payment is agreed, your [Xtream, M3U or MAG login](/support/getting-started/#what-you-receive) arrives in the same chat.', href: '/order/', cta: 'Use the order form' },
  { n: 3, title: 'Sign in and start watching', text: 'Follow the [guide for your device](/installation/), type in your login and the channel list loads. If you get stuck, someone is online to help.', href: '/installation/', cta: 'Open the guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots from the owner's folder: app title bar cropped,
 * upscaled to 1600px wide, served without re-compression.
 * Captions describe only what is visible; channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sports' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: 'Films & series' },
];

const S = (name) => `/images/shots/ih-${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'series-wall': [1600, 793], 'anime-library': [1600, 792], 'family-series': [1600, 792],
  'college-football': [1600, 792], 'basketball-final': [1600, 788], 'baseball-at-bat': [1600, 788],
  'news-channel': [1600, 791], 'motorsport-interview': [1600, 788], 'soccer-night': [1600, 793],
  'soccer-day': [1600, 791], 'drama-premium': [1600, 765], 'morning-show': [1600, 816],
  'local-feature': [1600, 809], 'hockey-game': [1600, 806], hero: [1600, 788],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('ih-', '').replace('.webp', '')] || [1600, 790];

export const screens = [
  { id: 'hockey', cat: 'sport', tag: 'Hockey', image: S('hockey-game'), title: 'Hockey with the day’s schedule below', text: 'A live ice hockey game in the player, a group of sports channels on the left and the programme timeline along the bottom of the window.' },
  { id: 'series-4k', cat: 'vod', tag: 'Series', image: S('series-wall'), title: 'A shelf of series with poster artwork', text: 'A series category in the player, every tile showing a poster, a year and a score, next to a long list of series groups.' },
  { id: 'morning', cat: 'live', tag: 'Networks', image: S('morning-show'), title: 'Regional stations from a big network', text: 'Local stations listed by city, a morning programme playing in the preview and the guide showing what comes next.' },
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('college-football'), title: 'College football on a Saturday', text: 'A game at the line of scrimmage on a sports network, with the rest of the group listing other fixtures.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('anime-library'), title: 'An anime section in a poster grid', text: 'Long-running favourites and new seasons side by side, each with its rating and year.' },
  { id: 'replay-night', cat: 'sport', tag: 'Soccer', image: S('soccer-night'), title: 'European club football on replay', text: 'A replay channel for continental club matches, with the match clock and score in the corner of the picture.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('drama-premium'), title: 'A premium drama channel group', text: 'A historical drama playing in the preview and its sister channels listed beside it.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('baseball-at-bat'), title: 'One channel for every ball game', text: 'A baseball package with each game on its own channel, named by teams and first pitch, and a hitter at the plate.' },
  { id: 'family-series', cat: 'vod', tag: 'Family', image: S('family-series'), title: 'Family and animated series', text: 'A family series category with artwork for live-action and animated shows across the grid.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('motorsport-interview'), title: 'Race weekend, in the paddock', text: 'A motor racing group with channels in several languages, here showing a pit-lane interview.' },
  { id: 'bulletin', cat: 'live', tag: 'News', image: S('news-channel'), title: 'Rolling news from around the world', text: 'A news group of round-the-clock channels, the current programme named next to each live picture.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('basketball-final'), title: 'Basketball, one game per channel', text: 'Separate channels for each basketball game, with the player showing the end screen of a summer-league match.' },
  { id: 'replay-day', cat: 'sport', tag: 'Soccer', image: S('soccer-day'), title: 'Full-match football replays', text: 'Another football replay channel, this time an afternoon fixture in progress with the scoreline at the top.' },
  { id: 'feature', cat: 'live', tag: 'Local TV', image: S('local-feature'), title: 'A weekend feature on a local station', text: 'A regional station airing a Saturday feature from a country shop, with the next shows lined up in the guide.' },
];

/** Headline numbers (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'films & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Clear 4K picture', text: 'Many channels and titles stream in 4K Ultra HD and the rest in Full HD. What reaches your screen also depends on the source, your device and [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A proper TV guide', text: 'The programme guide (EPG) loads into compatible apps, so tonight’s schedule is one scroll away instead of channel surfing.' },
  { icon: 'devices', title: 'No extra box to buy', text: 'Install a player app on [a device you already own](/devices/): Fire TV, a Smart TV, Apple TV, MAG, a phone, a tablet or a computer.' },
  { icon: 'doc', title: 'Three ways to log in', text: 'Xtream Codes, an M3U link or a MAG portal. The [login types guide](/support/getting-started/#what-you-receive) explains which one suits your app.' },
  { icon: 'grid', title: 'Sorted, not a jumble', text: 'Sport, news, films, kids and world TV are grouped by type and country, so the [channel list](/channels/) stays easy to browse.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'Choose how many devices play at the same time. Install the app anywhere you like; the [plan’s screen count](/pricing/) is what streams together.' },
  { icon: 'chat', title: 'Real people on WhatsApp', text: 'Message the [support team](/support/) at any hour. A person looks at your actual setup and sends back a fix.' },
  { icon: 'gift', title: 'Try before you pay', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and broadband first.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Test it first', text: 'A [free trial](/free-trial/) lets you watch IPTVHouse on your own screen before you spend anything.' },
  { icon: 'plans', title: 'Clear prices', text: '[Every plan](/pricing/) shows its total, its length and its screens. No contract and no add-ons.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels collected from every part of the world.' },
];
