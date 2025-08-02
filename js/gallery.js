document.addEventListener("DOMContentLoaded", () => {
  // Gallery filter functionality
  const filterBtns = document.querySelectorAll(".filter-btn")
  const galleryItems = document.querySelectorAll(".gallery-item")

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      // Remove active class from all buttons
      filterBtns.forEach((b) => b.classList.remove("active"))

      // Add active class to clicked button
      this.classList.add("active")

      // Get filter value
      const filter = this.getAttribute("data-filter")

      // Show/hide gallery items based on filter
      galleryItems.forEach((item) => {
        if (filter === "all" || item.classList.contains(filter)) {
          item.style.display = "block"
        } else {
          item.style.display = "none"
        }
      })
    })
  })

  // Gallery image modal
  const galleryModal = document.getElementById("imageModal")
  const modalImage = document.getElementById("modalImage")
  const modalCaption = document.getElementById("modalCaption")
  const closeBtn = galleryModal.querySelector(".close")

  // Open gallery modal when clicking on an image
  galleryItems.forEach((item) => {
    item.addEventListener("click", function () {
      const img = this.querySelector("img")
      const caption = this.querySelector(".gallery-info h3").textContent

      modalImage.src = img.src
      modalCaption.textContent = caption
      galleryModal.style.display = "block"
    })
  })

  // Close gallery modal
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      galleryModal.style.display = "none"
    })
  }

  // Close modal when clicking outside
  window.addEventListener("click", (event) => {
    if (event.target === galleryModal) {
      galleryModal.style.display = "none"
    }
  })
})
