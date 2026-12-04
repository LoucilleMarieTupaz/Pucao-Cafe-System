export const peso = (n) => `₱${Number(n || 0).toLocaleString()}`

export const initialCategories = [
  { categoryID: 1, name: 'Coffee', isActive: true },
  { categoryID: 2, name: 'Non-Coffee', isActive: true },
  { categoryID: 3, name: 'Refreshers', isActive: true },
  { categoryID: 4, name: 'Food Corner', isActive: true },
]

export const initialProducts = [
  ...[
    ['Americano', 95, '/menu/americano.png'],
    ['Café Latte', 115, '/menu/cafe-latte.png'],
    ['Vanilla Latte', 125, '/menu/vanilla-latte.png'],
    ['Spanish Latte', 125, '/menu/spanish-latte.png'],
    ['Café Mocha', 140, '/menu/cafe-mocha.png'],
    ['White Mocha', 140, '/menu/white-mocha.png'],
    ['Seasalt Cream Latte', 145, '/menu/seasalt-cream-latte.png'],
    ['Vanilla Cream Latte', 145, '/menu/vanilla-cream-latte.png'],
    ['Caramel Cream Latte', 160, '/menu/caramel-cream-latte.png'],
    ['White/Mocha Cream Latte', 155, '/menu/white-mocha-cream-latte.png'],
  ].map((x, i) => ({
    productID: i + 1, categoryID: 1, name: String(x[0]), description: 'Freshly prepared coffee.', price: Number(x[1]), isAvailable: true, imageURL: String(x[2]),
  })),
  ...[
    ['Pucào (Hot)', 120, '/menu/pucao-hot.png'],
    ['Pucào (Iced)', 120, '/menu/pucao-iced.png'],
    ['Mango Yakult', 120, '/menu/mango-yakult.png'],
    ['Matcha Latte', 135, '/menu/matcha-latte.png'],
    ['Matcha Cream Latte', 155, '/menu/matcha-cream-latte.png'],
    ['Strawberry Matcha', 155, '/menu/strawberry-matcha.png'],
    ['Strawberry Milk', 105, '/menu/strawberry-milk.png'],
    ['Peach Milk', 105, '/menu/peach-milk.png'],
  ].map((x, i) => ({
    productID: i + 11, categoryID: 2, name: String(x[0]), description: 'A smooth café favorite.', price: Number(x[1]), isAvailable: true, imageURL: String(x[2]),
  })),
  ...[
    ['Strawberry Ade', 85, '/menu/strawberry-ade.png'],
    ['Passion Fruit Ade', 85, '/menu/passion-fruit-ade.png'],
    ['Peach Ade', 85, '/menu/peach-ade.png'],
    ['Mango Shake', 100, '/menu/mango-shake.png'],
    ['Coke in Can', 65, '/menu/coke-in-a-can.png'],
    ['Bottled Water', 20, '/menu/bottled-water.png'],
  ].map((x, i) => ({
    productID: i + 19, categoryID: 3, name: String(x[0]), description: 'A bright, refreshing drink.', price: Number(x[1]), isAvailable: true, imageURL: String(x[2]),
  })),
  ...[
    ['Waffle', 35, '/menu/waffle.png'],
    ['French Toast', 85, '/menu/french-toast.png'],
    ['Fries (Cheese/Sour Cream/BBQ)', 75, '/menu/french-fries.png'],
    ['Hashbrown', 40, '/menu/hashbrown.png'],
    ['Rice', 20, '/menu/rice.png'],
  ].map((x, i) => ({
    productID: i + 25, categoryID: 4, name: String(x[0]), description: 'Freshly prepared starter.', price: Number(x[1]), isAvailable: true, imageURL: String(x[2]), subheading: 'Starters',
  })),
  ...[
    ['Hungarian Waffle', 195, '/menu/hungarian.png'],
    ['Chicken Wings', 250, '/menu/chicken-wings.png'],
    ['Chicken Shots', 250, '/menu/chicken-shots.png'],
    ['Chicken Shots Meal', 160, '/menu/chicken-shots-meal.png'],
    ['Spam Overload Meal', 160, '/menu/spam-overload.png'],
  ].map((x, i) => ({
    productID: i + 30, categoryID: 4, name: String(x[0]), description: 'Made fresh to order.', price: Number(x[1]), isAvailable: true, imageURL: String(x[2]), subheading: 'All Day Breaky',
  })),
]

export const initialZones = [
  { zoneID: 1, name: 'Cebu City Center', fee: 50, estimatedTime: '30–45 minutes', isActive: true },
  { zoneID: 2, name: 'Lahug / IT Park', fee: 65, estimatedTime: '35–50 minutes', isActive: true },
  { zoneID: 3, name: 'Talamban', fee: 80, estimatedTime: '45–60 minutes', isActive: true },
]

export const statusTone = {
  Pending: 'amber',
  Confirmed: 'blue',
  Preparing: 'violet',
  'Ready for Pickup': 'green',
  'Out for Delivery': 'green',
  Completed: 'green',
  Cancelled: 'red',
  Successful: 'green',
  Failed: 'red',
  Refunded: 'gray',
  Available: 'green',
  Unavailable: 'gray',
}
