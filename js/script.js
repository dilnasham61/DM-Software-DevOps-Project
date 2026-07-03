// Welcome message
console.log("ABC Technologies Website Loaded Successfully");

// Highlight current page
const currentPage = window.location.pathname.split("/").pop();
const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.style.color = "#ffcc00";
    }
});