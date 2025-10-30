/* ====================================== */
/* 1. FUNCIONALIDADE DO SLIDER (CARROSSEL) */
/* ====================================== */
let slideIndex = 1;
showSlides(slideIndex);

// Função para avançar/retroceder os slides
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Função para mostrar um slide específico (clicando no ponto)
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("slide");
  let dots = document.getElementsByClassName("dot");
  
  if (n > slides.length) {slideIndex = 1}    
  if (n < 1) {slideIndex = slides.length}
  
  // Esconde todos os slides
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  
  // Remove a classe 'active' de todos os pontos
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  
  // Exibe o slide atual e marca o ponto correspondente como ativo
  slides[slideIndex-1].style.display = "block";  
  dots[slideIndex-1].className += " active";
}

// ROLAGEM AUTOMÁTICA (Opcional: Descomente para ativar)
// function autoScroll() {
//   plusSlides(1); // Avança um slide
//   setTimeout(autoScroll, 5000); // Rola a cada 5 segundos
// }
// autoScroll(); 


/* ====================================== */
/* 2. FUNCIONALIDADE DO CARRINHO */
/* ====================================== */
let cart = [];
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountSpan = document.getElementById('cart-count');
const cartTotalSpan = document.getElementById('cart-total-price');

// Abre/Fecha o carrinho
function toggleCart() {
    cartSidebar.classList.toggle('open');
}

// Adiciona um item ao carrinho
function addToCart(product) {
    // Procura se o produto já existe no carrinho
    const existingItem = cart.find(item => item.name === product.name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartDisplay();
    alert(`${product.name} adicionado ao carrinho!`);
}

// Remove um item do carrinho
function removeFromCart(productName) {
    const itemIndex = cart.findIndex(item => item.name === productName);
    
    if (itemIndex > -1) {
        cart.splice(itemIndex, 1); // Remove o item
    }
    
    updateCartDisplay();
}

// Atualiza a visualização do carrinho e o contador/total
function updateCartDisplay() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let itemCount = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Seu carrinho está vazio.</p>';
    } else {
        cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('cart-item');
            
            // Calcula o subtotal do item
            const subtotal = item.price * item.quantity;
            total += subtotal;
            itemCount += item.quantity;

            itemElement.innerHTML = `
                <div class="cart-item-info">
                    <strong>${item.name}</strong><br>
                    ${item.quantity} x R$ ${item.price.toFixed(2).replace('.', ',')}
                </div>
                <span>R$ ${subtotal.toFixed(2).replace('.', ',')}</span>
                <button class="cart-item-remove" onclick="removeFromCart('${item.name}')">×</button>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    }

    cartCountSpan.textContent = itemCount;
    cartTotalSpan.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// Simula a finalização da compra
function checkout() {
    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }
    alert(`Compra de R$ ${cartTotalSpan.textContent.replace('R$ ', '')} finalizada! (Simulação)`);
    cart = []; // Limpa o carrinho após a "compra"
    updateCartDisplay();
    toggleCart(); // Fecha o carrinho
}

// Garante que o display seja iniciado corretamente ao carregar a página
document.addEventListener('DOMContentLoaded', updateCartDisplay);