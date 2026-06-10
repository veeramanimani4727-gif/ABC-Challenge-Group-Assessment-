// Function that picks and returns one of 3 random colours: Green, Blue, or Red
function getRandomColor() {
    const colors = ['green', 'blue', 'red'];
    const randomIndex = Math.floor(Math.random() * colors.length);
    return colors[randomIndex];
}

// Select all h5 tags
const h5Elements = document.querySelectorAll('h5');

// Loop through each h5 and add a click event listener
h5Elements.forEach(h5 => {
    h5.addEventListener('click', function() {
        // When someone clicks on any h5 tags, change to a random color (repeatable)
        const newColor = getRandomColor();
        this.style.color = newColor;
    });
});