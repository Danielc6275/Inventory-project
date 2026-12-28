
const products = require('./data.js')

const getAvailableProducts = function() {
    try {
       const availableProducts = products.filter(product => product.stock > 0);
       const sortedProducts = availableProducts.sort((a, b) => a.price - b.price);
       /* sort the available products by price in ascending order */
       
       res.json(sortedProducts); // Send the sorted products as a JSON response
    } catch (error) {
        res.status(500).json({ error: 'An error occurred within the application'});
    }
}

const getAvailableProducts2 = function(products) {
    const availableProducts = [];
    
    for (let i=0; i < products.length; i++) {
        if (products[i].stock > 0) {
            availableProducts.push(products[i])
        } 
    }
    return availableProducts;
}


const calculateInventoryValue = function() {
    try {
        const InventoryValue = products.reduce((total, product) => total + (product.price * product.stock), 0);
        res.json({ inventoryValue: InventoryValue }); 
    } catch (error) {
        res.status(500).json({ error: 'Error lol'})
    }
}

const findProduct = function(products, id) {
    const product = products.find(
        product => product.id === parseInt(id, 10)
    ); // parseInt to return the id as a number, not a string
    return product;
}

const getProductsByPrice = function(products, minPrice, maxPrice) {
    const filteredProducts = products.filter(product => product.price >= minPrice && product.price <= maxPrice);
    return filteredProducts;
}

const getCheapestAvailableProducts = function(products) {
    const cheapestAvailableProducts = products.filter(product => product.stock > 0);
    
    if (cheapestAvailableProducts.length === 0) {
        return undefined;
    }
    
    const cheapestProduct = cheapestAvailableProducts.reduce((prev, current) => (prev.price < current.price) ? prev : current);
    return cheapestProduct;
} 