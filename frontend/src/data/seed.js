export const peso = (n) => `₱${Number(n || 0).toLocaleString()}`

export const initialCategories = [
  { categoryID: 1, name: 'Coffee', isActive: true },
  { categoryID: 2, name: 'Non-Coffee', isActive: true },
  { categoryID: 3, name: 'Refreshers', isActive: true },
  { categoryID: 4, name: 'Food Corner', isActive: true },
]

export const initialProducts = [
  ...[
    ['Americano', 95],
    ['Café Latte', 115],
    ['Vanilla Latte', 125],
    ['Spanish Latte', 125],
    ['Café Mocha', 140],
    ['White Mocha', 140],
    ['Seasalt Cream Latte', 145],
    ['Vanilla Cream Latte', 145],
    ['Caramel Cream Latte', 160],
    ['White/Mocha Cream Latte', 155],
  ].map((x, i) => ({
    productID: i + 1, categoryID: 1, name: String(x[0]), description: 'Freshly prepared coffee.', price: Number(x[1]), isAvailable: true, imageURL: '',
  })),
  ...[
    ['Pucào Hot/Iced', 120],
    ['Mango Yakult', 120],
    ['Matcha Latte', 135],
    ['Matcha Cream Latte', 155],
    ['Strawberry Matcha', 155],
    ['Strawberry Milk', 105],
    ['Peach Milk', 105],
  ].map((x, i) => ({
    productID: i + 11, categoryID: 2, name: String(x[0]), description: 'A smooth café favorite.', price: Number(x[1]), isAvailable: true, imageURL: '',
  })),
  ...[
    ['Strawberry Ade', 85],
    ['Passion Fruit Ade', 85],
    ['Peach Ade', 85],
    ['Mango Shake', 100],
    ['Coke in Can', 65],
    ['Bottled Water', 20],
  ].map((x, i) => ({
    productID: i + 18, categoryID: 3, name: String(x[0]), description: 'A bright, refreshing drink.', price: Number(x[1]), isAvailable: true, imageURL: '',
  })),
  ...[
    ['Waffle', 35],
    ['French Toast', 85],
    ['Fries (Cheese/Sour Cream/BBQ)', 75],
    ['Hashbrown', 40],
    ['Rice', 20],
  ].map((x, i) => ({
    productID: i + 24, categoryID: 4, name: String(x[0]), description: 'Freshly prepared starter.', price: Number(x[1]), isAvailable: true, imageURL: '', subheading: 'Starters',
  })),
  ...[
    ['Hungarian Waffle', 195],
    ['Chicken Wings', 250],
    ['Chicken Shots (2)', 250],
    ['Chicken Shots Meal', 160],
    ['Spam Overload Meal', 160],
  ].map((x, i) => ({
    productID: i + 29, categoryID: 4, name: String(x[0]), description: 'Made fresh to order.', price: Number(x[1]), isAvailable: true, imageURL: '', subheading: 'All Day Breaky',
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
