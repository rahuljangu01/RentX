// RentX Products - Simple Data
const products = [
    { id: 1, cat: 'bike', name: 'RE Himalayan 450', price: 1200, img: 'images/RE Himalayan 450.avif', trend: true },
    { id: 2, cat: 'bike', name: 'RE Classic 350', price: 800, img: 'images/Royal Enfield Classic 350.avif', trend: false },
    { id: 3, cat: 'bike', name: 'Hero Xpulse 200', price: 600, img: 'images/Hero Xpulse 200 4V.avif', trend: false },
    { id: 4, cat: 'bike', name: 'KTM Adventure 390', price: 1400, img: 'images/KTM Adventure 390.jpg', trend: true },
    { id: 5, cat: 'bike', name: 'RE Interceptor 650', price: 1800, img: 'images/Royal Enfield Interceptor 650.jpg', trend: false },
    { id: 6, cat: 'bike', name: 'Jawa 42 Bobber', price: 1100, img: 'images/Jawa 42 Bobber.avif', trend: false },
    { id: 11, cat: 'scooty', name: 'Aprilia SR 150', price: 650, img: 'images/Aprilia SR 150.jpg', trend: false },
    { id: 12, cat: 'scooty', name: 'Honda Activa 6G', price: 400, img: 'images/Honda Activa 6G Premium.avif', trend: false },
    { id: 13, cat: 'scooty', name: 'Suzuki Access 125', price: 450, img: 'images/Suzuki Access 125.webp', trend: false },
    { id: 14, cat: 'scooty', name: 'TVS Ntorq 125', price: 500, img: 'images/TVS Ntorq 125 Race Edition.avif', trend: false },
    { id: 16, cat: 'car', name: 'Thar Roxx 4-Door', price: 3500, img: 'images/thar-rox.jpg', trend: true },
    { id: 17, cat: 'car', name: 'Maruti Jimny 4x4', price: 2800, img: 'images/jimmy.avif', trend: false },
    { id: 18, cat: 'car', name: 'Force Gurkha', price: 4000, img: 'images/gurkha.webp', trend: true },
    { id: 19, cat: 'car', name: 'Scorpio-N 4x4', price: 4500, img: 'images/scorpion.avif', trend: false },
    { id: 20, cat: 'car', name: 'Modified Gypsy', price: 2000, img: 'images/gypsy.jpg', trend: false },
    { id: 21, cat: 'gear', name: 'Full Riding Suit', price: 500, img: 'images/riding-suit.avif', trend: false },
    { id: 22, cat: 'gear', name: 'Leather Gloves', price: 100, img: 'images/gloves.webp', trend: false },
    { id: 23, cat: 'gear', name: 'GoPro Hero 11', price: 700, img: 'images/gopro.jpg', trend: true },
    { id: 24, cat: 'gear', name: 'Axor Helmet', price: 250, img: 'images/helmet.jpg', trend: false },
    { id: 25, cat: 'gear', name: 'Knee Guards', price: 150, img: 'images/knee-gaurd.webp', trend: false },
    { id: 26, cat: 'gear', name: 'Premium Tent', price: 400, img: 'images/tent.jpg', trend: false }
];

// Product Details - Simple
const productDetails = {
    1: { model: '2024 Hanle Black', engine: '452cc', power: '40 PS', desc: 'Ultimate adventure tourer.' },
    2: { model: '2023 Reborn', engine: '349cc', power: '20 PS', desc: 'Timeless legend.' },
    3: { model: '2023 Rally', engine: '199cc', power: '19 PS', desc: 'Best budget off-roader.' },
    4: { model: '2024 Gen-3', engine: '373cc', power: '43 PS', desc: 'Ready-to-race.' },
    5: { model: '2023 Alloy', engine: '648cc', power: '47 PS', desc: 'Powerful twin-cylinder.' },
    6: { model: '2024 Black', engine: '334cc', power: '30 PS', desc: 'Stunning bobber.' },
    11: { model: '2023 Race', engine: '154cc', power: '10 PS', desc: 'Sports scooty.' },
    12: { model: '2024 DLX', engine: '109cc', power: '8 PS', desc: 'India\'s favorite.' },
    13: { model: '2023 BT', engine: '124cc', power: '9 PS', desc: 'Premium styling.' },
    14: { model: '2024 XT', engine: '124cc', power: '9 PS', desc: 'Performance scooty.' },
    16: { model: '2024 MT', engine: '2.2L Diesel', power: '175 PS', desc: 'The beast.' },
    17: { model: '2023 Alpha', engine: '1.5L', power: '105 PS', desc: 'Mountain goat.' },
    18: { model: '2024 Adv', engine: '2.6L', power: '140 PS', desc: 'Pure off-road.' },
    19: { model: '2024 Z8L', engine: '2.2L', power: '175 PS', desc: 'Big Daddy SUV.' },
    20: { model: 'Off-road', engine: '1.3L', power: '80 PS', desc: 'Original off-road king.' },
    21: { model: 'Level-2', spec1: 'CE Certified', spec2: 'Waterproof', desc: 'Complete safety.' },
    22: { model: 'Carbon', spec1: 'Anti-Slip', spec2: 'Touch Screen', desc: 'Max safety gloves.' },
    23: { model: '5.3K HD', spec1: 'GP2', spec2: 'Waterproof', desc: 'Cinematic recording.' },
    24: { model: 'Streak', spec1: 'DOT/ECE', spec2: 'Dual Visor', desc: 'Premium helmet.' },
    25: { model: 'Bionic', spec1: 'Impact Guard', spec2: 'Adjustable', desc: 'Off-road safety.' },
    26: { model: '4-Person', spec1: 'UV Shield', spec2: 'Waterproof', desc: 'Sleep under stars.' }
};
