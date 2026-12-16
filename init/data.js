// const sampleListings = [
//   {
//     title: "Cozy Beachfront Cottage",
//     description: "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 1500,
//     location: "Malibu",
//     country: "United States",
//     category: "cozy beach",
//   },
//   {
//     title: "Modern Loft in Downtown",
//     description: "Stay in the heart of the city in this stylish loft apartment. Perfect for urban explorers!",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 1200,
//     location: "New York City",
//     country: "United States",
//     category: "cities",
//   },
//   {
//     title: "Mountain Retreat",
//     description: "Unplug and unwind in this peaceful mountain cabin. Surrounded by nature, it's a perfect place to recharge.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 1000,
//     location: "Aspen",
//     country: "United States",
//     category: "mountains",
//   },
//   {
//     title: "Historic Villa in Tuscany",
//     description: "Experience the charm of Tuscany in this beautifully restored villa. Explore the rolling hills and vineyards.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 2500,
//     location: "Florence",
//     country: "Italy",
//     category: "resorts",
//   },
//   {
//     title: "Secluded Treehouse Getaway",
//     description: "Live among the treetops in this unique treehouse retreat. A true nature lover's paradise.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 800,
//     location: "Portland",
//     country: "United States",
//     category: "forest",
//   },
//   {
//     title: "Beachfront Paradise",
//     description: "Step out of your door onto the sandy beach. This beachfront condo offers the ultimate relaxation.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 2000,
//     location: "Cancun",
//     country: "Mexico",
//     category: "cozy beach",
//   },
//   {
//     title: "Rustic Cabin by the Lake",
//     description: "Spend your days fishing and kayaking on the serene lake. This cozy cabin is perfect for outdoor enthusiasts.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 900,
//     location: "Lake Tahoe",
//     country: "United States",
//     category: "mountains",
//   },
//   {
//     title: "Luxury Penthouse with City Views",
//     description: "Indulge in luxury living with panoramic city views from this stunning penthouse apartment.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 3500,
//     location: "Los Angeles",
//     country: "United States",
//     category: "cities",
//   },
//   {
//     title: "Ski-In/Ski-Out Chalet",
//     description: "Hit the slopes right from your doorstep in this ski-in/ski-out chalet in the Swiss Alps.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 3000,
//     location: "Verbier",
//     country: "Switzerland",
//     category: "mountains",
//   },
//   {
//     title: "Safari Lodge in the Serengeti",
//     description: "Experience the thrill of the wild in a comfortable safari lodge. Witness the Great Migration up close.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 4000,
//     location: "Serengeti National Park",
//     country: "Tanzania",
//     category: "farms",
//   },
//   {
//     title: "Historic Canal House",
//     description: "Stay in a piece of history in this beautifully preserved canal house in Amsterdam's iconic district.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 1800,
//     location: "Amsterdam",
//     country: "Netherlands",
//     category: "cities",
//   },
//   {
//     title: "Private Island Retreat",
//     description: "Have an entire island to yourself for a truly exclusive and unforgettable vacation experience.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 10000,
//     location: "Fiji",
//     country: "Fiji",
//     category: "resorts",
//   },
//   {
//     title: "Charming Cottage in the Cotswolds",
//     description: "Escape to the picturesque Cotswolds in this quaint and charming cottage with a thatched roof.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 1200,
//     location: "Cotswolds",
//     country: "United Kingdom",
//     category: "farms",
//   },
//   {
//     title: "Historic Brownstone in Boston",
//     description: "Step back in time in this elegant historic brownstone located in the heart of Boston.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1533619239233-6280475a633a?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 2200,
//     location: "Boston",
//     country: "United States",
//     category: "cities",
//   },
//   {
//     title: "Beachfront Bungalow in Bali",
//     description: "Relax on the sandy shores of Bali in this beautiful beachfront bungalow with a private pool.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1602391833977-358a52198938?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 1800,
//     location: "Bali",
//     country: "Indonesia",
//     category: "cozy beach",
//   },
//   {
//     title: "Mountain View Cabin in Banff",
//     description: "Enjoy breathtaking mountain views from this cozy cabin in the Canadian Rockies.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 1500,
//     location: "Banff",
//     country: "Canada",
//     category: "mountains",
//   },
//   {
//     title: "Art Deco Apartment in Miami",
//     description: "Step into the glamour of the 1920s in this stylish Art Deco apartment in South Beach.",
//     image: {
//       filename: "listingimage",
//       url: "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 1600,
//     location: "Miami",
//     country: "United States",
//     category: "cozy beach",
//   },
//   {
//     title: "Tropical Villa in Phuket",
//     description: "Escape to a tropical paradise in this luxurious villa with a private infinity pool in Phuket.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 3000,
//     location: "Phuket",
//     country: "Thailand",
//     category: "resorts",
//   },
//   {
//     title: "Historic Castle in Scotland",
//     description: "Live like royalty in this historic castle in the Scottish Highlands.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 4000,
//     location: "Scottish Highlands",
//     country: "United Kingdom",
//     category: "castle",
//   },
//   {
//     title: "Desert Oasis in Dubai",
//     description: "Experience luxury in the middle of the desert in this opulent oasis in Dubai with a private pool.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 5000,
//     location: "Dubai",
//     country: "United Arab Emirates",
//     category: "resorts",
//   },
//   {
//     title: "Rustic Log Cabin in Montana",
//     description: "Unplug and unwind in this cozy log cabin surrounded by the natural beauty of Montana.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 1100,
//     location: "Montana",
//     country: "United States",
//     category: "mountains",
//   },
//   {
//     title: "Beachfront Villa in Greece",
//     description: "Enjoy the crystal-clear waters of the Mediterranean in this beautiful beachfront villa on a Greek island.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 2500,
//     location: "Mykonos",
//     country: "Greece",
//     category: "cozy beach",
//   },
//   {
//     title: "Eco-Friendly Treehouse Retreat",
//     description: "Stay in an eco-friendly treehouse nestled in the forest. Perfect for nature lovers.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 750,
//     location: "Costa Rica",
//     country: "Costa Rica",
//     category: "forest",
//   },
//   {
//     title: "Historic Cottage in Charleston",
//     description: "Experience the charm of historic Charleston in this beautifully restored cottage with a private garden.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 1600,
//     location: "Charleston",
//     country: "United States",
//     category: "cities",
//   },
//   {
//     title: "Modern Apartment in Tokyo",
//     description: "Explore the vibrant city of Tokyo from this modern and centrally located apartment.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 2000,
//     location: "Tokyo",
//     country: "Japan",
//     category: "cities",
//   },
//   {
//     title: "Lakefront Cabin in New Hampshire",
//     description: "Spend your days by the lake in this cozy cabin in the scenic White Mountains of New Hampshire.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 1200,
//     location: "New Hampshire",
//     country: "United States",
//     category: "camping",
//   },
//   {
//     title: "Luxury Villa in the Maldives",
//     description: "Indulge in luxury in this overwater villa in the Maldives with stunning views of the Indian Ocean.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 6000,
//     location: "Maldives",
//     country: "Maldives",
//     category: "resorts",
//   },
//   {
//     title: "Ski Chalet in Aspen",
//     description: "Hit the slopes in style with this luxurious ski chalet in the world-famous Aspen ski resort.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 4000,
//     location: "Aspen",
//     country: "United States",
//     category: "mountains",
//   },
//   {
//     title: "Secluded Beach House in Costa Rica",
//     description: "Escape to a secluded beach house on the Pacific coast of Costa Rica. Surf, relax, and unwind.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=60",
//     },
//     price: 1800,
//     location: "Costa Rica",
//     country: "Costa Rica",
//     category: "cozy beach",
//   },
// ];





const sampleListings = [
  {
    title: "Himalayan Mountain Retreat",
    description: "Enjoy breathtaking views of the Himalayas from this peaceful mountain retreat.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1519681393784-d120267933ba" },
    price: 2500,
    location: "Manali",
    country: "India",
    category: "mountains",
    geometry: { type: "Point", coordinates: [77.1892, 32.2432] }
  },
  {
    title: "Tropical Beach Paradise",
    description: "A beautiful beachfront escape with crystal-clear waters and white sand.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
    price: 3500,
    location: "Goa",
    country: "India",
    category: "cozy beach",
    geometry: { type: "Point", coordinates: [73.8278, 15.2993] }
  },
  {
    title: "Luxury Ocean Resort",
    description: "Experience luxury with private pools and stunning ocean views.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d" },
    price: 8500,
    location: "Maldives",
    country: "Maldives",
    category: "resorts",
    geometry: { type: "Point", coordinates: [73.2207, 3.2028] }
  },
  {
    title: "Modern City Hotel",
    description: "A comfortable hotel located in the heart of the city.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1566073771259-6a8506099945" },
    price: 4500,
    location: "Mumbai",
    country: "India",
    category: "hotels",
    geometry: { type: "Point", coordinates: [72.8777, 19.0760] }
  },
  {
    title: "Forest Wooden Cabin",
    description: "Stay surrounded by nature in a cozy wooden cabin.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8" },
    price: 2800,
    location: "Coorg",
    country: "India",
    category: "forest",
    geometry: { type: "Point", coordinates: [75.8069, 12.3375] }
  },
  {
    title: "Fairytale Castle Stay",
    description: "Experience royal living in a historic castle with beautiful gardens.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23" },
    price: 12000,
    location: "Edinburgh",
    country: "Scotland",
    category: "castle",
    geometry: { type: "Point", coordinates: [-3.1883, 55.9533] }
  },
  {
    title: "Countryside Farmhouse",
    description: "Relax in a peaceful farmhouse surrounded by green fields.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef" },
    price: 2200,
    location: "Nashik",
    country: "India",
    category: "farms",
    geometry: { type: "Point", coordinates: [73.7898, 19.9975] }
  },
  {
    title: "New York City Apartment",
    description: "Stay in a stylish apartment with spectacular city views.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2" },
    price: 9500,
    location: "New York",
    country: "USA",
    category: "cities",
    geometry: { type: "Point", coordinates: [-74.0060, 40.7128] }
  },
  {
    title: "Mountain Camping Experience",
    description: "Enjoy an unforgettable camping experience under the stars.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d" },
    price: 1200,
    location: "Rishikesh",
    country: "India",
    category: "camping",
    geometry: { type: "Point", coordinates: [78.2676, 30.0869] }
  },
  {
    title: "Private Island Escape",
    description: "A secluded island getaway with beautiful beaches and tropical scenery.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1519046904884-53103b34b206" },
    price: 15000,
    location: "Bali",
    country: "Indonesia",
    category: "island",
    geometry: { type: "Point", coordinates: [115.1889, -8.4095] }
  }
];

// Generate 90 additional listings from realistic destinations
const destinations = [
  ["Shimla", "India", 77.1734, 31.1048],
  ["Darjeeling", "India", 88.2636, 27.0360],
  ["Srinagar", "India", 74.7973, 34.0837],
  ["Leh", "India", 77.5771, 34.1526],
  ["Ooty", "India", 76.6950, 11.4064],
  ["Jaipur", "India", 75.7873, 26.9124],
  ["Udaipur", "India", 73.7125, 24.5854],
  ["Kerala", "India", 76.2711, 10.8505],
  ["Pondicherry", "India", 79.8083, 11.9416],
  ["Andaman", "India", 92.6586, 11.7401],
  ["Paris", "France", 2.3522, 48.8566],
  ["London", "England", -0.1276, 51.5072],
  ["Tokyo", "Japan", 139.6917, 35.6895],
  ["Dubai", "UAE", 55.2708, 25.2048],
  ["Sydney", "Australia", 151.2093, -33.8688],
  ["Rome", "Italy", 12.4964, 41.9028],
  ["Barcelona", "Spain", 2.1734, 41.3851],
  ["Santorini", "Greece", 25.4615, 36.3932],
  ["Bali", "Indonesia", 115.1889, -8.4095],
  ["Phuket", "Thailand", 98.3381, 7.8804],
  ["Cape Town", "South Africa", 18.4241, -33.9249],
  ["Istanbul", "Turkey", 28.9784, 41.0082],
  ["Swiss Alps", "Switzerland", 8.2275, 46.8182],
  ["Vancouver", "Canada", -123.1207, 49.2827],
  ["Los Angeles", "USA", -118.2437, 34.0522],
  ["Miami", "USA", -80.1918, 25.7617],
  ["Kathmandu", "Nepal", 85.3240, 27.7172],
  ["Colombo", "Sri Lanka", 79.8612, 6.9271],
  ["Pokhara", "Nepal", 83.9856, 28.2096],
  ["Queenstown", "New Zealand", 168.6626, -45.0312]
];

const categories = [
  "mountains",
  "cozy beach",
  "resorts",
  "hotels",
  "forest",
  "castle",
  "farms",
  "cities",
  "camping",
  "island"
];

const titles = [
  "Luxury Mountain Villa",
  "Peaceful Beach House",
  "Beautiful Nature Retreat",
  "Cozy Wooden Cottage",
  "Premium Holiday Resort",
  "Modern Luxury Hotel",
  "Private Forest Hideaway",
  "Elegant Castle Residence",
  "Traditional Farm Stay",
  "Downtown Luxury Apartment"
];

const descriptions = [
  "A beautiful place to relax and enjoy an unforgettable holiday.",
  "Experience comfort and luxury surrounded by breathtaking scenery.",
  "Perfect for travelers looking for peace, adventure and relaxation.",
  "Enjoy a wonderful stay with amazing views and modern amenities.",
  "A unique getaway offering a memorable travel experience."
];

const listings = [...sampleListings];

for (let i = 0; i < 90; i++) {
  const destination = destinations[i % destinations.length];
  const category = categories[i % categories.length];

  listings.push({
    title: `${titles[i % titles.length]} ${i + 11}`,
    description: descriptions[i % descriptions.length],
    image: {
      filename: "listingimage",
      url: `https://images.unsplash.com/photo-${[
        "1505693416388-ac5ce068fe85",
        "1510798831971-661eb04b3739",
        "1449158743715-0a90ebb6d2d8",
        "1499793983690-e29da59ef1c2",
        "1502672260266-1c1ef2d93688",
        "1511818966892-d7d671e672a2",
        "1470770841072-f978cf4d019e",
        "1464822759023-fed622ff2c3b",
        "1493246507139-91e8fad9978e",
        "1500530855697-b586d89ba3ee"
      ][i % 10]}`
    },
    price: 1500 + (i % 10) * 1000,
    location: destination[0],
    country: destination[1],
    category,
    geometry: {
      type: "Point",
      coordinates: [
        destination[2] + ((i % 5) * 0.005),
        destination[3] + ((i % 5) * 0.005)
      ]
    },
    reviews: [],
    owner: undefined
  });
}
module.exports = { data: listings };
