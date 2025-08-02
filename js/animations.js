document.addEventListener("DOMContentLoaded", () => {
  // Loading animation
  const loadingOverlay = document.createElement("div")
  loadingOverlay.className = "loading-overlay"
  loadingOverlay.innerHTML = `
    <div style="text-align: center;">
      <div class="loading-spinner"></div>
      <div class="loading-text">Loading Elegant Dining...</div>
    </div>
  `
  document.body.appendChild(loadingOverlay)

  // Hide loading overlay after page loads
  window.addEventListener("load", () => {
    setTimeout(() => {
      loadingOverlay.classList.add("hidden")
      setTimeout(() => {
        document.body.removeChild(loadingOverlay)
      }, 500)
    }, 1000)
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

  // Scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animated")

        // Stagger animation for grid items
        if (entry.target.classList.contains("stagger-parent")) {
          const children = entry.target.querySelectorAll(".stagger-child")
          children.forEach((child, index) => {
            setTimeout(() => {
              child.classList.add("animated")
            }, index * 100)
          })
        }
      }
    })
  }, observerOptions)

  // Add animation classes to elements
  const animateElements = document.querySelectorAll(`
    .intro h2, .intro p,
    .featured-dishes h2,
    .testimonials h2,
    .cta h2, .cta p,
    .about-content, .about-image,
    .philosophy-content, .philosophy-image,
    .team-member,
    .value-item,
    .gallery-item,
    .contact-info, .contact-form-container,
    .reservation-info, .reservation-form-container,
    .policy-item,
    .faq-item
  `)

  animateElements.forEach((el) => {
    el.classList.add("animate-on-scroll")
    observer.observe(el)
  })

  // Add stagger animation to grids
  const grids = document.querySelectorAll(".dishes-grid, .menu-grid, .team-grid, .values-grid, .baskets-grid")
  grids.forEach((grid) => {
    grid.classList.add("stagger-parent")
    const items = grid.children
    Array.from(items).forEach((item) => {
      item.classList.add("stagger-child", "animate-on-scroll")
    })
    observer.observe(grid)
  })

  // Parallax effect for hero section
  const hero = document.querySelector(".hero")
  if (hero) {
    window.addEventListener("scroll", () => {
      const scrolled = window.pageYOffset
      const rate = scrolled * -0.5
      hero.style.transform = `translateY(${rate}px)`
    })
  }

  // Smooth scrolling for anchor links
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

  // Enhanced button interactions
  const buttons = document.querySelectorAll(".btn")
  buttons.forEach((btn) => {
    btn.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-3px) scale(1.02)"
    })

    btn.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)"
    })

    btn.addEventListener("mousedown", function () {
      this.style.transform = "translateY(0) scale(0.98)"
    })

    btn.addEventListener("mouseup", function () {
      this.style.transform = "translateY(-3px) scale(1.02)"
    })
  })

  // Card tilt effect
  const cards = document.querySelectorAll(".dish-card, .menu-item, .team-member, .value-item")
  cards.forEach((card) => {
    card.addEventListener("mousemove", function (e) {
      const rect = this.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const centerX = rect.width / 2
      const centerY = rect.height / 2

      const rotateX = (y - centerY) / 10
      const rotateY = (centerX - x) / 10

      this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateZ(0)"
    })
  })

  // Text typing effect for hero
  const heroTitle = document.querySelector(".hero h1")
  if (heroTitle) {
    const text = heroTitle.textContent
    heroTitle.textContent = ""
    heroTitle.style.borderRight = "2px solid white"

    let i = 0
    const typeWriter = () => {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i)
        i++
        setTimeout(typeWriter, 100)
      } else {
        setTimeout(() => {
          heroTitle.style.borderRight = "none"
        }, 1000)
      }
    }

    setTimeout(typeWriter, 1500)
  }

  // Counter animation for numbers
  const counters = document.querySelectorAll(".counter")
  counters.forEach((counter) => {
    const target = Number.parseInt(counter.getAttribute("data-target"))
    const increment = target / 100
    let current = 0

    const updateCounter = () => {
      if (current < target) {
        current += increment
        counter.textContent = Math.ceil(current)
        setTimeout(updateCounter, 20)
      } else {
        counter.textContent = target
      }
    }

    observer.observe(counter)
    counter.addEventListener("animated", updateCounter)
  })

  // Image lazy loading with fade effect
  const images = document.querySelectorAll("img[data-src]")
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src
        img.classList.add("fade-in")
        imageObserver.unobserve(img)
      }
    })
  })

  images.forEach((img) => imageObserver.observe(img))

  // Add ripple effect to buttons
  function createRipple(event) {
    const button = event.currentTarget
    const circle = document.createElement("span")
    const diameter = Math.max(button.clientWidth, button.clientHeight)
    const radius = diameter / 2

    circle.style.width = circle.style.height = `${diameter}px`
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`
    circle.classList.add("ripple")

    const ripple = button.getElementsByClassName("ripple")[0]
    if (ripple) {
      ripple.remove()
    }

    button.appendChild(circle)
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", createRipple)
  })

  // Add CSS for ripple effect
  const rippleCSS = `
    .btn {
      position: relative;
      overflow: hidden;
    }
    
    .ripple {
      position: absolute;
      border-radius: 50%;
      background-color: rgba(255, 255, 255, 0.6);
      transform: scale(0);
      animation: ripple-animation 0.6s linear;
      pointer-events: none;
    }
    
    @keyframes ripple-animation {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
  `

  const style = document.createElement("style")
  style.textContent = rippleCSS
  document.head.appendChild(style)

  // Magnetic effect for interactive elements
  const magneticElements = document.querySelectorAll(".btn, .cart-icon, .logo")
  magneticElements.forEach((el) => {
    el.addEventListener("mousemove", function (e) {
      const rect = this.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2

      this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`
    })

    el.addEventListener("mouseleave", function () {
      this.style.transform = "translate(0, 0)"
    })
  })
})
