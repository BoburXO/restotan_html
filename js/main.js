document.addEventListener("DOMContentLoaded", () => {
  // Shopping cart functionality
  const cart = JSON.parse(localStorage.getItem("cart")) || []

  // Update cart count with animation
  function updateCartCount() {
    const cartCountElements = document.querySelectorAll(".cart-count")
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0)

    cartCountElements.forEach((element) => {
      element.style.transition = "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
      element.style.transform = "scale(1.3)"
      element.style.background = "#ff4444"

      setTimeout(() => {
        element.textContent = totalItems
        element.style.transform = "scale(1)"
        element.style.background =
          totalItems > 0 ? window.getComputedStyle(document.documentElement).getPropertyValue("--accent-color") : "#ccc"
      }, 150)
    })

    // Update cart icon animation
    const cartIcon = document.querySelector(".cart-icon")
    if (cartIcon && totalItems > 0) {
      cartIcon.classList.add("has-items")
    } else if (cartIcon) {
      cartIcon.classList.remove("has-items")
    }
  }

  // Enhanced cart notification with beautiful animation
  function showCartNotification(itemName, action = "added") {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll(".cart-notification")
    existingNotifications.forEach((notification) => notification.remove())

    const notification = document.createElement("div")
    notification.className = "cart-notification"
    notification.innerHTML = `
      <div class="notification-content">
        <div class="notification-icon">
          <i class="fas fa-check-circle"></i>
        </div>
        <div class="notification-text">
          <p class="notification-title">${itemName}</p>
          <p class="notification-subtitle">${action === "added" ? (window.languageManager ? window.languageManager.t("addedToCart") : "added to cart!") : action}</p>
        </div>
        <div class="notification-close" onclick="this.parentElement.remove()">
          <i class="fas fa-times"></i>
        </div>
      </div>
      <div class="notification-progress"></div>
    `

    document.body.appendChild(notification)

    // Animate in
    setTimeout(() => {
      notification.classList.add("show")
    }, 100)

    // Start progress bar
    const progressBar = notification.querySelector(".notification-progress")
    setTimeout(() => {
      progressBar.style.width = "0%"
    }, 200)

    // Auto hide after 4 seconds
    setTimeout(() => {
      notification.classList.remove("show")
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification)
        }
      }, 300)
    }, 4000)
  }

  // Add to cart function - make it globally available
  window.addToCart = (id, name, price, image) => {
    console.log("Adding to cart:", { id, name, price, image }) // Debug log

    const existingItem = cart.find((item) => item.id === id)

    if (existingItem) {
      existingItem.quantity += 1
      showCartNotification(name, `quantity updated (${existingItem.quantity})`)
    } else {
      cart.push({
        id,
        name,
        price: Number(price),
        image,
        quantity: 1,
      })
      showCartNotification(name, "added to cart!")
    }

    // Save to localStorage
    localStorage.setItem("cart", JSON.stringify(cart))
    console.log("Cart updated:", cart) // Debug log

    // Update cart count with animation
    updateCartCount()

    // Add bounce animation to cart icon
    const cartIcon = document.querySelector(".cart-icon")
    if (cartIcon) {
      cartIcon.style.animation = "none"
      setTimeout(() => {
        cartIcon.style.animation = "bounce 0.6s ease, float 3s ease-in-out infinite 0.6s"
      }, 10)
    }

    // Add button success animation
    const clickedButton = event?.target
    if (clickedButton && clickedButton.classList.contains("btn")) {
      const originalText = clickedButton.textContent
      clickedButton.innerHTML = '<i class="fas fa-check"></i> Added!'
      clickedButton.style.background = "#28a745"
      clickedButton.disabled = true

      setTimeout(() => {
        clickedButton.innerHTML = originalText
        clickedButton.style.background = ""
        clickedButton.disabled = false
      }, 2000)
    }
  }

  // Initialize cart count on page load
  updateCartCount()

  // Mobile menu toggle
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn")
  const menu = document.querySelector(".menu")

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      menu.classList.toggle("active")
      mobileMenuBtn.classList.toggle("active")
    })
  }

  // Google Sign-In initialization
  function initializeGoogleSignIn() {
    if (typeof window.google !== "undefined" && window.google.accounts) {
      window.google.accounts.id.initialize({
        client_id: "YOUR_GOOGLE_CLIENT_ID", // Replace with your actual Google Client ID
        callback: handleCredentialResponse,
        auto_select: false,
        cancel_on_tap_outside: true,
      })
    }
  }

  // Handle Google Sign-In response
  function handleCredentialResponse(response) {
    try {
      // Decode the JWT token to get user information
      const payload = JSON.parse(atob(response.credential.split(".")[1]))

      const userData = {
        email: payload.email,
        name: payload.name,
        picture: payload.picture,
        given_name: payload.given_name,
        family_name: payload.family_name,
      }

      // For demo purposes, allow any Google account
      const loginMessage = document.getElementById("loginMessage")
      if (loginMessage) {
        loginMessage.innerHTML = `<span>✅ ${window.languageManager ? window.languageManager.t("welcomeBack") : "Welcome back"}, ${userData.given_name || userData.name}!</span>`
        loginMessage.className = "login-message success"
      }

      // Store login info in localStorage
      localStorage.setItem("user", JSON.stringify(userData))

      // Update UI to show logged in state
      updateLoginState()

      // Close modal after delay
      setTimeout(() => {
        const loginModal = document.getElementById("loginModal")
        if (loginModal) {
          loginModal.style.display = "none"
        }
      }, 1500)
    } catch (error) {
      console.error("Error processing Google Sign-In:", error)
      const loginMessage = document.getElementById("loginMessage")
      if (loginMessage) {
        loginMessage.innerHTML = `❌ ${window.languageManager ? window.languageManager.t("loginError") : "Login error occurred."}`
        loginMessage.className = "login-message error"
      }
    }
  }

  // Login modal functionality
  const loginBtn = document.getElementById("loginBtn")
  const loginModal = document.getElementById("loginModal")
  const closeBtn = loginModal ? loginModal.querySelector(".close") : null
  const googleLoginBtn = document.getElementById("googleLoginBtn")

  // Open login modal
  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      if (loginModal) {
        loginModal.style.display = "block"
      }
    })
  }

  // Close login modal
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      if (loginModal) {
        loginModal.style.display = "none"
      }
    })
  }

  // Close modal when clicking outside
  window.addEventListener("click", (event) => {
    if (event.target === loginModal) {
      if (loginModal) {
        loginModal.style.display = "none"
      }
    }
  })

  // Google Sign-In button click
  if (googleLoginBtn) {
    googleLoginBtn.addEventListener("click", () => {
      const loginMessage = document.getElementById("loginMessage")
      if (loginMessage) {
        loginMessage.innerHTML = `${window.languageManager ? window.languageManager.t("loggingIn") : "Logging in..."}`

        loginMessage.className = "login-message"
      }

      // Try to use Google Sign-In API
      if (typeof window.google !== "undefined" && window.google.accounts) {
        window.google.accounts.id.prompt()
      } else {
        // Fallback to simulated login for demo
        setTimeout(() => {
          const userData = {
            email: "demo@example.com",
            name: "Demo User",
            given_name: "Demo",
            picture: "https://via.placeholder.com/150",
          }

          if (loginMessage) {
            loginMessage.innerHTML = `<span>✅ ${window.languageManager ? window.languageManager.t("welcomeBack") : "Welcome back"}, ${userData.given_name}!</span>`
            loginMessage.className = "login-message success"
          }

          localStorage.setItem("user", JSON.stringify(userData))
          updateLoginState()

          setTimeout(() => {
            if (loginModal) {
              loginModal.style.display = "none"
            }
          }, 1500)
        }, 1500)
      }
    })
  }

  // Check if user is already logged in
  function updateLoginState() {
    const user = JSON.parse(localStorage.getItem("user"))
    if (user) {
      // Update login button to show user is logged in
      if (loginBtn) {
        const firstName = user.given_name || user.name.split(" ")[0]
        loginBtn.innerHTML = `
          <img src="${user.picture}" alt="Profile" style="width: 24px; height: 24px; border-radius: 50%; margin-right: 8px; border: 2px solid white;">
          <span>${window.languageManager ? window.languageManager.t("hello") : "Hello"}, ${firstName}</span>
        `
        loginBtn.style.background = "linear-gradient(135deg, #28a745, #20c997)"
        loginBtn.style.borderColor = "#28a745"
      }

      // If on reservation page, show the form and hide login message
      const loginRequiredMessage = document.getElementById("login-required-message")
      const reservationForm = document.getElementById("reservation-form")

      if (loginRequiredMessage && reservationForm) {
        loginRequiredMessage.style.display = "none"
        reservationForm.style.display = "block"

        // Pre-fill email field
        const emailField = document.getElementById("email")
        if (emailField) {
          emailField.value = user.email
        }

        // Pre-fill name field
        const nameField = document.getElementById("name")
        if (nameField && !nameField.value) {
          nameField.value = user.name
        }
      }
    }
  }

  // Call on page load
  updateLoginState()

  // Handle reservation login button if on reservation page
  const reservationLoginBtn = document.getElementById("reservationLoginBtn")
  if (reservationLoginBtn) {
    reservationLoginBtn.addEventListener("click", () => {
      if (loginModal) {
        loginModal.style.display = "block"
      }
    })
  }

  // FAQ accordion on contact page
  const faqItems = document.querySelectorAll(".faq-item")
  if (faqItems.length > 0) {
    faqItems.forEach((item) => {
      const question = item.querySelector(".faq-question")
      question.addEventListener("click", () => {
        item.classList.toggle("active")
      })
    })
  }

  // Initialize Google Sign-In when the page loads
  initializeGoogleSignIn()

  // Load Google Sign-In API
  const script = document.createElement("script")
  script.src = "https://accounts.google.com/gsi/client"
  script.async = true
  script.defer = true
  script.onload = initializeGoogleSignIn
  document.head.appendChild(script)

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Header scroll effect
  const header = document.querySelector("header")
  let lastScrollTop = 0

  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop

    if (scrollTop > 100) {
      header.classList.add("scrolled")
    } else {
      header.classList.remove("scrolled")
    }

    // Hide/show header on scroll
    if (scrollTop > lastScrollTop && scrollTop > 200) {
      header.style.transform = "translateY(-100%)"
    } else {
      header.style.transform = "translateY(0)"
    }
    lastScrollTop = scrollTop
  })
})
