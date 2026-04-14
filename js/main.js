// Simple Functions
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}

function showProducts(items) {
    let html = '';
    items.forEach(item => {
        html += `
            <div class="card">
                <div class="card-img-box">
                    <img src="${item.img}" alt="${item.name}">
                </div>
                <div class="card-info">
                    <span class="category">${item.cat}</span>
                    <h3>${item.name}</h3>
                    <p class="price">₹${item.price} <span>/ day</span></p>
                    <a href="item.html?id=${item.id}" class="btn-primary" style="display:block; width:100%; margin-top:15px; text-align:center;">Details</a>
                </div>
            </div>
        `;
    });
    document.getElementById('product-grid').innerHTML = html;
}

function filterProducts(cat, btn) {
    document.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    let filtered = cat === 'all' ? products : products.filter(p => p.cat === cat);
    showProducts(filtered);
}

function loadDetails() {
    let id = new URLSearchParams(window.location.search).get('id') || 1;
    let item = products.find(p => p.id == id);
    let d = productDetails[id];
    let box = document.getElementById('product-detail');
    
    if (!item) { box.innerHTML = '<h1>Not Found</h1>'; return; }
    
    let specs = item.cat === 'gear' 
        ? `<div class="spec-grid"><div class="spec-box"><span>Type</span><strong>${d.model}</strong></div><div class="spec-box"><span>Feature</span><strong>${d.spec1}</strong></div><div class="spec-box"><span>Status</span><strong style="color:#0f0;">Available</strong></div></div>`
        : `<div class="spec-grid"><div class="spec-box"><span>Engine</span><strong>${d.engine}</strong></div><div class="spec-box"><span>Power</span><strong>${d.power}</strong></div><div class="spec-box"><span>Status</span><strong style="color:#0f0;">Available</strong></div></div>`;
    
    box.innerHTML = `
        <div class="item-wrapper">
            <div class="item-media"><img src="${item.img}" alt="${item.name}"></div>
            <div class="item-details">
                <span class="badge">${item.cat.toUpperCase()}</span>
                <h1>${item.name}</h1>
                <p style="color:#888;">${d.desc}</p>
                ${specs}
                <div class="booking-card">
                    <label>Days</label>
                    <input type="number" id="days" value="1" min="1" onchange="updatePrice(${item.price})">
                    <div class="total-row"><span>Total</span><span class="orange" id="total">₹${item.price}</span></div>
                    <button class="btn-primary" style="width:100%; margin-top:15px;" onclick="addCart('${item.name}',${item.price},'${item.img}')">Add to Backpack</button>
                </div>
            </div>
        </div>
    `;
}

function updatePrice(price) {
    let days = document.getElementById('days').value || 1;
    document.getElementById('total').innerText = '₹' + (days * price);
}

function addCart(name, price, img) {
    let days = document.getElementById('days').value || 1;
    let cart = JSON.parse(localStorage.getItem('rentx_cart')) || [];
    cart.push({name, price, duration: days, img});
    localStorage.setItem('rentx_cart', JSON.stringify(cart));
    updateCart();
    alert('Added: ' + name);
}

function updateCart() {
    let cart = JSON.parse(localStorage.getItem('rentx_cart')) || [];
    document.querySelectorAll('#cart-count').forEach(c => c.innerText = cart.length);
}

window.onload = updateCart;
