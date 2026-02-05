console.log("This is the cc_3b.js file");
let inventory = [
    {
        sku: "1001",
        name: "Football",
        price: 26.99,
        stock: 250
    },
    {
        sku: "2001",
        name: "Basketball",
        price: 21.99,
        stock: 500
    },
    {
        sku: "3001",
        name: "Golf Ball",
        price: 3.99,
        stock: 2000
    },
    {
        sku: "4001",
        name: "Baseball",
        price: 9.99,
        stock: 1250
    } 
];

inventory.forEach(item => {
    console.log(`SKU: ${item.sku}, Name: ${item.name}, Price: $${item.price}, Stock: ${item.stock}`);
});

inventory.push({
    sku: "5001",
    name: "Tennis Ball",
    price: 4.99,
    stock: 1500     
});
console.log("After adding Tennis Ball:");

let removedproduct = inventory.pop();
console.log(`Removed product: SKU: ${removedproduct.sku}, Name: ${removedproduct.name}`);

inventory[0].price = 24.99;
console.log("After updating Football price:");

inventory[1].stock = 100;
console.log("After updating Basketball stock:");

inventory.forEach(item => {
    console.log(`SKU: ${item.sku}, Name: ${item.name}, Price: $${item.price}, Stock: ${item.stock}`);
});

let orders = [
    {
        orderId: "10001",
        items: [
            { sku: "1001", quantity: 2 },
            { sku: "3001", quantity: 12 }
        ]
    },
    {
        orderId: "10002",
        items: [
            { sku: "2001", quantity: 1 },
            { sku: "4001", quantity: 4 }
        ]
    },
    {
        orderId: "10003",
        items: [
            { sku: "3001", quantity: 6 },
            { sku: "5001", quantity: 3 }
        ]
    }
];

function findproduct(sku) {
    return inventory.find(item => item.sku === sku);
}

function processOrders(order) {
    // Check if all items have sufficient stock first
    for(let item of order.items) {
        let product = findproduct(item.sku);
        
        if (!product) {
            return `Error: Product with SKU ${item.sku} not found in inventory.`;
        }
        
        if(product.stock < item.quantity) {
            return `Insufficient stock for ${product.name} (${item.sku}). Requested: ${item.quantity}, Available: ${product.stock}`;
        }
    }
    
    // If all checks passed, process the order
    let total = 0;
    for(let item of order.items) {
        let product = findproduct(item.sku);
        product.stock -= item.quantity;
        total += product.price * item.quantity;
    }
    return `Order ID: ${order.orderId} processed successfully. Total amount: $${total.toFixed(2)}`;
}

orders.forEach(order => {
    let result = processOrders(order);
    console.log(result);
});

console.log("\nUpdated Inventory after processing orders:");
inventory.forEach(item => {
    console.log(`SKU: ${item.sku}, Name: ${item.name}, Price: $${item.price}, Stock: ${item.stock}`);
});

let totalInventoryValue = inventory.reduce((total, item) => {
    return total + (item.price * item.stock);
}, 0);
console.log(`\nTotal Inventory Value: $${totalInventoryValue.toFixed(2)}`);

let lowStockItems = inventory.filter(item => item.stock < 5);
console.log("\nLow Stock Items:");
if (lowStockItems.length > 0) {
    lowStockItems.forEach(item => {
        console.log(`${item.name} (${item.sku}) - Stock: ${item.stock}`);
    });
} else {
    console.log("No low stock items.");
}

let priceList = inventory.map(item => {
    return `${item.name} - $${item.price}`;
});
console.log("\nPrice List:");
priceList.forEach(item => {
    console.log(item);
});

