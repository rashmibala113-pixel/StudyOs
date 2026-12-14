
const navLinks = document.querySelectorAll(".nav-link");

// Get all page sections
const pages = document.querySelectorAll(".page-section");


// Function to switch pages
function showPage(pageId) {

    // Hide all sections
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Remove active style from all buttons
    navLinks.forEach(link => {
        link.classList.remove("active");
    });

    // Show selected section
    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    // Highlight selected navigation button
    const selectedLink = document.querySelector(
        `.nav-link[data-page="${pageId}"]`
    );

    if (selectedLink) {
        selectedLink.classList.add("active");
    }

}


// Add click events to navigation buttons
navLinks.forEach(link => {

    link.addEventListener("click", () => {

        const pageId = link.dataset.page;

        showPage(pageId);

    });

});


// Handle buttons that navigate to another section
document.querySelectorAll("[data-go]").forEach(button => {

    button.addEventListener("click", () => {

        showPage(button.dataset.go);

    });

});
