const slider1 = document.getElementById('slider-1');
const slider2 = document.getElementById('slider-2');
const displayVal1 = document.getElementById('range1-val');
const displayVal2 = document.getElementById('range2-val');

// Function to handle the constraints
function checkConstraints()
 {
    let val1 = parseInt(slider1.value);
    let val2 = parseInt(slider2.value);
    
    // Ensure the left handle is always less than the right handle
    if (val1 >= val2) {
        // If they overlap, adjust the current handle based on which one moved
        if (this === slider1) {
            slider1.value = val2 - 50; // Move left handle back one step (increment of 50)
        } else {
            slider2.value = val1 + 50; // Move right handle forward one step
        }
        val1 = parseInt(slider1.value);
        val2 = parseInt(slider2.value);
    }
    
    // Update the displayed numbers
    displayVal1.textContent = val1;
    displayVal2.textContent = val2;
}

// Add event listeners to both sliders
slider1.addEventListener('input', checkConstraints);
slider2.addEventListener('input', checkConstraints);


checkConstraints.call(slider2); 