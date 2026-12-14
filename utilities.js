function displaylight() {
    // 1. Toggle the dark mode colors
    document.body.classList.toggle("dark-mode");
    
    // 2. Grab the image
    const logoImg = document.getElementById("logo-img");
    
    // 3. Swap the image based on the mode
    if (document.body.classList.contains("dark-mode")) {
        logoImg.src = "AltLogo.webp"; 
    } else {
        logoImg.src = "Logo.webp"; 
    }
}