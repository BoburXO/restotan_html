document.addEventListener("DOMContentLoaded", () => {
  // Reservation form functionality
  const reservationForm = document.getElementById("reservation-form")
  const summaryDetails = document.getElementById("summary-details")
  const priceSummary = document.getElementById("price-summary")
  const discountRow = document.getElementById("discount-row")
  const discountAmount = document.getElementById("discount-amount")
  const totalAmount = document.getElementById("total-amount")
  const confirmationModal = document.getElementById("confirmationModal")
  const confirmationDetails = document.getElementById("confirmation-details")
  const closeConfirmation = document.getElementById("closeConfirmation")

  // Form fields
  const nameField = document.getElementById("name")
  const emailField = document.getElementById("email")
  const phoneField = document.getElementById("phone")
  const dateField = document.getElementById("date")
  const timeField = document.getElementById("time")
  const guestsField = document.getElementById("guests")
  const occasionField = document.getElementById("occasion")
  const requestsField = document.getElementById("requests")
  const promoField = document.getElementById("promo")

  // Set minimum date to today
  if (dateField) {
    const today = new Date()
    const yyyy = today.getFullYear()
    const mm = String(today.getMonth() + 1).padStart(2, "0")
    const dd = String(today.getDate()).padStart(2, "0")
    dateField.min = `${yyyy}-${mm}-${dd}`
  }

  // Update reservation summary when form fields change
  const formFields = [nameField, phoneField, dateField, timeField, guestsField, occasionField, promoField]

  formFields.forEach((field) => {
    if (field) {
      field.addEventListener("change", updateSummary)
    }
  })

  function updateSummary() {
    if (!dateField.value || !timeField.value || !guestsField.value) {
      summaryDetails.innerHTML = "<p>Please fill out the required fields to see your reservation summary.</p>"
      priceSummary.style.display = "none"
      return
    }

    const date = new Date(dateField.value)
    const formattedDate = date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })

    const guestsText = guestsField.value === "1" ? "1 Person" : `${guestsField.value} People`

    let summaryHTML = `
      <p><strong>Date:</strong> ${formattedDate}</p>
      <p><strong>Time:</strong> ${timeField.value}</p>
      <p><strong>Party Size:</strong> ${guestsText}</p>
    `

    if (occasionField.value) {
      summaryHTML += `<p><strong>Occasion:</strong> ${occasionField.value}</p>`
    }

    summaryDetails.innerHTML = summaryHTML
    priceSummary.style.display = "block"

    // Check for promo code
    const reservationFee = 20.0
    let discount = 0

    if (promoField.value.toLowerCase() === "abdullah-pro") {
      discount = 100.0
      discountRow.style.display = "flex"
      discountAmount.textContent = `-$${discount.toFixed(2)}`
    } else {
      discountRow.style.display = "none"
    }

    const total = reservationFee - discount
    totalAmount.textContent = `$${total.toFixed(2)}`
  }

  // Handle form submission
  if (reservationForm) {
    reservationForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Show confirmation modal
      const date = new Date(dateField.value)
      const formattedDate = date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
      const guestsText = guestsField.value === "1" ? "1 Person" : `${guestsField.value} People`

      let confirmHTML = `
        <p><strong>Name:</strong> ${nameField.value}</p>
        <p><strong>Email:</strong> ${emailField.value}</p>
        <p><strong>Phone:</strong> ${phoneField.value}</p>
        <p><strong>Date:</strong> ${formattedDate}</p>
        <p><strong>Time:</strong> ${timeField.value}</p>
        <p><strong>Party Size:</strong> ${guestsText}</p>
      `

      if (occasionField.value) {
        confirmHTML += `<p><strong>Occasion:</strong> ${occasionField.value}</p>`
      }

      if (requestsField.value) {
        confirmHTML += `<p><strong>Special Requests:</strong> ${requestsField.value}</p>`
      }

      // Add payment info
      const reservationFee = 20.0
      let discount = 0

      if (promoField.value.toLowerCase() === "abdullah-pro") {
        discount = 100.0
        confirmHTML += `<p><strong>Promo Code:</strong> ${promoField.value} (-$${discount.toFixed(2)})</p>`
      }

      const total = reservationFee - discount
      confirmHTML += `<p><strong>Total:</strong> $${total.toFixed(2)}</p>`

      confirmationDetails.innerHTML = confirmHTML
      confirmationModal.style.display = "block"
    })
  }

  // Close confirmation modal
  if (closeConfirmation) {
    closeConfirmation.addEventListener("click", () => {
      confirmationModal.style.display = "none"
      // Reset form after successful submission
      reservationForm.reset()

      // Pre-fill email if user is logged in
      const user = JSON.parse(localStorage.getItem("user"))
      if (user && emailField) {
        emailField.value = user.email
      }

      // Reset summary
      summaryDetails.innerHTML = "<p>Please fill out the form to see your reservation summary.</p>"
      priceSummary.style.display = "none"
    })
  }

  // Close modal when clicking outside
  window.addEventListener("click", (event) => {
    if (event.target === confirmationModal) {
      confirmationModal.style.display = "none"
    }
  })
})
