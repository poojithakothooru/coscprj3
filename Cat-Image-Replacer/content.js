// Function to replace all images with random cat images
async function replaceImages() {
    try {
        // Fetch random cat image from The Cat API
        const response = await fetch("https://api.thecatapi.com/v1/images/search?limit=1");
        const data = await response.json();

        const catImage = data[0].url;

        // Get all images on the webpage
        const images = document.querySelectorAll("img");

        // Replace each image
        images.forEach((img) => {
            img.src = catImage;
            img.srcset = "";
            img.removeAttribute("srcset");
        });

        console.log("All images replaced with cat images!");
    } catch (error) {
        console.error("Error fetching cat image:", error);
    }
}

// Run the function when the page loads
replaceImages();