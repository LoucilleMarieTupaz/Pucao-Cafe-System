export const peso = (n) => `₱${Number(n || 0).toLocaleString()}`

export const initialCategories = [
  { categoryID: 1, name: 'Coffee', isActive: true },
  { categoryID: 2, name: 'Non-Coffee', isActive: true },
  { categoryID: 3, name: 'Food', isActive: true },
  { categoryID: 4, name: 'Dessert', isActive: true },
  { categoryID: 5, name: 'Add-Ons', isActive: true },
]

export const initialProducts = [
  ...[['Americano', 95], ['Café Latte', 110], ['Vanilla Latte', 120], ['Spanish Latte', 120], ['Café Mocha', 135], ['White Mocha', 135], ['Orange Espresso', 135], ['Caramel Cream Latte', 150]].map((x, i) => ({
    productID: i + 1, categoryID: 1, name: String(x[0]), description: 'Freshly prepared coffee.', price: Number(x[1]), isAvailable: true, imageURL: '',
  })),
  ...[['Pucào (Hot)', 110], ['Pucào (Iced)', 115], ['Matcha Latte', 130], ['Matcha Cream Latte', 150], ['Strawberry Matcha', 145], ['Strawberry Ade', 75], ['Passion Fruit Ade', 75], ['Peach Ade', 75], ['Mango Shake', 95], ['Coke in Can', 65]].map((x, i) => ({
    productID: i + 9, categoryID: 2, name: String(x[0]), description: i >= 5 ? 'A bright, refreshing drink.' : 'A smooth café favorite.', price: Number(x[1]), isAvailable: true, imageURL: '', subheading: i >= 5 ? 'Refreshers' : undefined,
  })),
  ...[['Breakfast Overload', 245], ['Chicken Waffle (Good for 2)', 325], ['Chicken Shots (Honey Garlic)', 130], ['Hungarian Waffle', 195], ['Banana Pancake', 190], ['Clubhouse (Good for 2)', 235], ['Sandwich Overload', 185], ['Nashville Chicken', 200]].map((x, i) => ({
    productID: i + 19, categoryID: 3, name: String(x[0]), description: i === 2 ? 'Choose from two serving sizes.' : 'Made fresh to order.', price: Number(x[1]), isAvailable: true, imageURL: '', subheading: i >= 5 ? 'Sandwiches' : undefined,
  })),
  { productID: 27, categoryID: 4, name: 'Burnt Basque Cheesecake', description: 'Rich, creamy, and deeply caramelized.', price: 120, isAvailable: true, imageURL: '' },
  { productID: 28, categoryID: 4, name: 'Cakes & Cookies', description: 'Varies on availability.', price: 0, isAvailable: false, imageURL: '' },
  ...[['Rice', 20], ['French Fries', 60], ['Waffle', 35], ['Espresso Shot', 30], ['Hashbrown', 35], ['Sauce (pump)', 15], ['Syrup (pump)', 10]].map((x, i) => ({
    productID: i + 29, categoryID: 5, name: String(x[0]), description: 'Add to your order.', price: Number(x[1]), isAvailable: true, imageURL: '',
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
