document.addEventListener("DOMContentLoaded", () => {
    const userData = localStorage.getItem("iLearnuUser")

    if (userData) {
        const user = JSON.parse(userData)
        const displayName = document.getElementById("displayName")
        const displayGrade = document.getElementById("displayGrade")

        if (displayName) {
            displayName.textContent = user.fullName
        }
        if (displayGrade) {
            displayGrade.textContent = user.grade
        }

        console.log("[v0] User data loaded:", user)
    } else {
        // Redirect to login if no user data
        console.log("[v0] No user data found, redirecting to login")
        window.location.href = "login.html"
    }

    const navItems = document.querySelectorAll(".nav-item")
    const sections = document.querySelectorAll(".section")
    const sectionTitle = document.getElementById("section-title")

    // titles
    const sectionTitles = {
        modules: "Modules",
        worksheets: "Worksheets",
        "visual-aids": "Visual Aids",
        videos: "Videos & Tutorials",
        reading: "Reading Materials",
    }

    // items
    navItems.forEach((item) => {
        item.addEventListener("click", function () {
            const sectionId = this.getAttribute("data-section")

            // Remove active class from all nav items and sections
            navItems.forEach((nav) => nav.classList.remove("active"))
            sections.forEach((section) => section.classList.remove("active"))

            // Add active class to clicked nav item and corresponding section
            this.classList.add("active")
            document.getElementById(sectionId).classList.add("active")

            // Update section title
            sectionTitle.textContent = sectionTitles[sectionId] || "Content"

            console.log("[v0] Navigated to section:", sectionId)
        })
    })

    const logoutBtn = document.querySelector(".logout-btn")
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("iLearnuUser")
            alert("You have been logged out successfully!")
            console.log("[v0] User logged out")
            window.location.href = "login.html"
        })
    }

    const cardButtons = document.querySelectorAll(".btn-primary")
    cardButtons.forEach((button) => {
        button.addEventListener("click", function (e) {
            e.preventDefault()
            const cardTitle = this.closest(".card").querySelector("h4").textContent
            console.log("[v0] Clicked on:", cardTitle)
            alert(`Opening: ${cardTitle}`)
        })
    })

    console.log("[v0] Platform initialized successfully")
})
