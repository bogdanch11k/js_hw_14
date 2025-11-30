const API_URL = 'https://dummyjson.com/products?limit=100&skip=0';
let allProducts = [];
const productsContainer = document.getElementById('productsContainer');
const searchInput = document.getElementById('searchInput');

async function fetchProducts() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`Помилка HTTP: ${response.status}`);
        }

        const data = await response.json();
        allProducts = data.products;

        document.getElementById('loadingMessage').style.display = 'none';
        renderProducts(allProducts);

    } catch (error) {
        console.error('Помилка завантаження продуктів:', error);
        productsContainer.innerHTML = '<p class="error-message">Не вдалося завантажити продукти. Спробуйте пізніше.</p>';
    }
}

function createProductCardHTML(product) {
    const discountedPrice = product.price - (product.price * product.discountPercentage / 100);
    
    return `
        <div class="product-card">
            <span class="discount-tag">${product.discountPercentage.toFixed(2)}%</span>
            <span class="category-tag">${product.category}</span>
            <img src="${product.thumbnail}" alt="${product.title}">
            <h2>${product.title}</h2>
            <p class="description">${product.description}</p>
            <div class="product-info">
                <span class="price">${discountedPrice.toFixed(2)} $</span>
                <button class="cart-button">Купити</button>
            </div>
        </div>
    `;
}

function renderProducts(productsToRender) {
    productsContainer.innerHTML = '';
    
    if (productsToRender.length === 0) {
        productsContainer.innerHTML = '<p>Немає товарів, що відповідають вашому запиту.</p>';
        return;
    }

    const cardsHTML = productsToRender.map(createProductCardHTML).join('');
    productsContainer.innerHTML = cardsHTML;
}

function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    if (searchTerm === '') {
        renderProducts(allProducts);
        return;
    }

    const filteredProducts = allProducts.filter(product => {
        const title = product.title.toLowerCase();
        const description = product.description.toLowerCase();
        
        return title.includes(searchTerm) || description.includes(searchTerm);
    });

    renderProducts(filteredProducts);
}

fetchProducts();

searchInput.addEventListener('input', handleSearch);