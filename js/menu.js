document.addEventListener("DOMContentLoaded", () => {
    // Menu tabs functionality
    const menuTabs = document.querySelectorAll(".menu-tab")
    const menuItems = document.querySelectorAll(".menu-items")
  
    menuTabs.forEach((tab) => {
      tab.addEventListener("click", function () {
        // Remove active class from all tabs
        menuTabs.forEach((t) => t.classList.remove("active"))
  
        // Add active class to clicked tab
        this.classList.add("active")
  
        // Hide all menu sections
        menuItems.forEach((item) => (item.style.display = "none"))
  
        // Show the selected menu section
        const category = this.getAttribute("data-category")
        document.getElementById(category).style.display = "block"
      })
    })
  })
      