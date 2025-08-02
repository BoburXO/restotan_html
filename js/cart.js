document.addEventListener("DOMContentLoaded", () => {
  // Get cart from localStorage
  let cart = JSON.parse(localStorage.getItem("cart")) || []

  // DOM elements
  const cartItemsContainer = document.getElementById("cartItems")
  const subtotalElement = document.getElementById("subtotal")
  const deliveryFeeElement = document.getElementById("deliveryFee")
  const totalElement = document.getElementById("total")
  const discountElement = document.getElementById("discount")
  const discountRow = document.getElementById("discountRow")
  const promoCodeInput = document.getElementById("promoCode")
  const applyPromoButton = document.getElementById("applyPromo")
  const promoMessage = document.getElementById("promoMessage")
  const checkoutButton = document.getElementById("checkoutBtn")
  const deliveryOptions = document.querySelectorAll('input[name="deliveryOption"]')
  const deliveryAddressField = document.getElementById("deliveryAddress")
  const orderConfirmationModal = document.getElementById("orderConfirmationModal")
  const orderConfirmationDetails = document.getElementById("orderConfirmationDetails")
  const closeOrderConfirmation = document.getElementById("closeOrderConfirmation")

  // Variables
  let deliveryFee = 0 // Default to free delivery (7 days)
  let discount = 0
  let promoCodeApplied = false

  // Helper function to get translation
  function t(key) {
    return window.languageManager ? window.languageManager.t(key) : key
  }

  // Render cart items
  function renderCart() {
    if (!cartItemsContainer) return

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="empty-cart">
          <i class="fas fa-shopping-cart"></i>
          <h3>${t("cartEmpty") || "Your cart is empty"}</h3>
          <p>${t("addDeliciousItems") || "Add some delicious items from our menu!"}</p>
          <a href="menu.html" class="btn">${t("browseMenu") || "Browse Menu"}</a>
        </div>
      `
      updateSummary()
      return
    }

    let cartHTML = ""

    cart.forEach((item) => {
      cartHTML += `
        <div class="cart-item">
          <div class="cart-item-image">
            <img src="${item.image}" alt="${item.name}">
          </div>
          <div class="cart-item-details">
            <h3>${item.name}</h3>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
          </div>
          <div class="cart-item-quantity">
            <button class="quantity-btn" onclick="window.updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
            <span>${item.quantity}</span>
            <button class="quantity-btn" onclick="window.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
          </div>
          <div class="cart-item-total">
            $${(item.price * item.quantity).toFixed(2)}
          </div>
          <button class="remove-btn" onclick="window.removeItem('${item.id}')">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      `
    })

    cartItemsContainer.innerHTML = cartHTML

    // Update summary
    updateSummary()
  }

  // Update cart summary
  function updateSummary() {
    const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)
    const total = subtotal + deliveryFee - discount

    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`
    if (deliveryFeeElement) deliveryFeeElement.textContent = deliveryFee === 0 ? "FREE" : `$${deliveryFee.toFixed(2)}`
    if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`

    if (discount > 0 && discountRow) {
      discountRow.style.display = "flex"
      if (discountElement) discountElement.textContent = `-$${discount.toFixed(2)}`
    } else if (discountRow) {
      discountRow.style.display = "none"
    }
  }

  // Update quantity
  window.updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      window.removeItem(id)
      return
    }

    const itemIndex = cart.findIndex((item) => item.id === id)
    if (itemIndex !== -1) {
      cart[itemIndex].quantity = newQuantity
      localStorage.setItem("cart", JSON.stringify(cart))
      renderCart()
      window.updateCartCount()
    }
  }

  // Remove item
  window.removeItem = (id) => {
    cart = cart.filter((item) => item.id !== id)
    localStorage.setItem("cart", JSON.stringify(cart))
    renderCart()
    window.updateCartCount()
  }

  // Apply promo code
  if (applyPromoButton) {
    applyPromoButton.addEventListener("click", () => {
      if (!promoCodeInput) return

      const promoCode = promoCodeInput.value.trim()

      if (promoCode === "") {
        if (promoMessage) {
          promoMessage.textContent = t("enterPromoCode") || "Please enter a promo code"
          promoMessage.className = "promo-message error"
        }
        return
      }

      if (promoCode.toLowerCase() === "abdullah-pro") {
        discount = 100.0
        promoCodeApplied = true
        if (promoMessage) {
          promoMessage.textContent = t("promoApplied") || "Promo code applied successfully!"
          promoMessage.className = "promo-message success"
        }
        updateSummary()
      } else {
        discount = 0
        promoCodeApplied = false
        if (promoMessage) {
          promoMessage.textContent = t("invalidPromo") || "Invalid promo code"
          promoMessage.className = "promo-message error"
        }
        updateSummary()
      }
    })
  }

  // Handle delivery option changes
  deliveryOptions.forEach((option) => {
    option.addEventListener("change", function () {
      deliveryFee = Number.parseFloat(this.dataset.fee)
      updateSummary()
    })
  })

  // Checkout button
  if (checkoutButton) {
    checkoutButton.addEventListener("click", () => {
      if (cart.length === 0) {
        alert(t("cartEmptyCheckout") || "Your cart is empty. Please add items before checking out.")
        return
      }

      if (!promoCodeApplied) {
        alert(t("enterPromoToContinue") || "Please enter the promo code 'Abdullah-pro' to continue.")
        if (promoCodeInput) promoCodeInput.focus()
        return
      }

      if (!deliveryAddressField) return

      const address = deliveryAddressField.value.trim()
      if (!address) {
        alert(t("enterDeliveryAddress") || "Please enter your delivery address.")
        deliveryAddressField.focus()
        return
      }

      // Get selected delivery option
      const selectedDelivery = document.querySelector('input[name="deliveryOption"]:checked')
      if (!selectedDelivery) return

      const deliveryDays = selectedDelivery.value
      const deliveryFeeAmount = Number.parseFloat(selectedDelivery.dataset.fee)

      // Show confirmation modal
      const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)
      const total = subtotal + deliveryFee - discount

      let confirmHTML = `
        <div class="order-details">
          <h3>${t("orderSummary") || "Order Summary"}</h3>
          <div class="order-items">
      `

      cart.forEach((item) => {
        confirmHTML += `
          <div class="order-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        `
      })

      confirmHTML += `
          </div>
          <div class="order-summary">
            <div class="summary-line">
              <span>${t("subtotal") || "Subtotal"}:</span>
              <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-line">
              <span>${t("delivery") || "Delivery"} (${deliveryDays} ${deliveryDays > 1 ? t("days") || "days" : t("day") || "day"}):</span>
              <span>${deliveryFeeAmount === 0 ? "FREE" : "$" + deliveryFeeAmount.toFixed(2)}</span>
            </div>
      `

      if (discount > 0) {
        confirmHTML += `
            <div class="summary-line discount">
              <span>${t("discount") || "Discount"} (Abdullah-pro):</span>
              <span>-$${discount.toFixed(2)}</span>
            </div>
        `
      }

      confirmHTML += `
            <div class="summary-line total">
              <span>${t("total") || "Total"}:</span>
              <span>$${total.toFixed(2)}</span>
            </div>
          </div>
          <div class="delivery-info">
            <h3>${t("deliveryInfo") || "Delivery Information"}</h3>
            <p><strong>${t("address") || "Address"}:</strong> ${address}</p>
            <p><strong>${t("estimatedDelivery") || "Estimated Delivery"}:</strong> ${new Date(Date.now() + deliveryDays * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
          </div>
        </div>
      `

      if (orderConfirmationDetails) {
        orderConfirmationDetails.innerHTML = confirmHTML
      }

      if (orderConfirmationModal) {
        orderConfirmationModal.style.display = "block"
      }

      // Clear cart after successful order
      cart = []
      localStorage.setItem("cart", JSON.stringify(cart))
      window.updateCartCount()
    })
  }

  // Close confirmation modal
  if (closeOrderConfirmation) {
    closeOrderConfirmation.addEventListener("click", () => {
      if (orderConfirmationModal) {
        orderConfirmationModal.style.display = "none"
      }
      window.location.href = "index.html" // Redirect to home page
    })
  }

  // Close modal when clicking outside
  window.addEventListener("click", (event) => {
    if (event.target === orderConfirmationModal) {
      if (orderConfirmationModal) {
        orderConfirmationModal.style.display = "none"
      }
      window.location.href = "index.html" // Redirect to home page
    }
  })

  // Initialize cart count function
  window.updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || []
    const cartCountElements = document.querySelectorAll(".cart-count")
    cartCountElements.forEach((element) => {
      element.textContent = cart.reduce((total, item) => total + item.quantity, 0)
    })
  }

  // Initialize
  renderCart()
  window.updateCartCount()
})
