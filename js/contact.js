document.addEventListener("DOMContentLoaded", () => {
  // Contact form functionality
  const contactForm = document.getElementById("contact-form")
  const messageModal = document.getElementById("messageModal")
  const closeMessage = document.getElementById("closeMessage")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Show message sent confirmation
      messageModal.style.display = "block"
    })
  }

  // Close message modal
  if (closeMessage) {
    closeMessage.addEventListener("click", () => {
      messageModal.style.display = "none"
      // Reset form after successful submission
      contactForm.reset()
    })
  }

  // Close modal when clicking outside
  window.addEventListener("click", (event) => {
    if (event.target === messageModal) {
      messageModal.style.display = "none"
    }
  })
})
