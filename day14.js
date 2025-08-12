let cross = document.querySelector(".plus-coint");
let card = document.querySelector(".hidden");
let clear = document.querySelector(".cross-coint")
let ticket = document.querySelector(".ticket");

cross.addEventListener("click" , ()=>{
    card.style.display ="block"
    // ticket.style.display="block"
})
clear.addEventListener("click" , ()=>{
    card.style.display="none"
})
// Get elements
const colorBoxes = document.querySelectorAll('.color-box');
const txtCard = document.querySelector('.txt-card');
const container = document.querySelector('.cointainer');

// Add click event to each color box
colorBoxes.forEach(box => {
    box.addEventListener('click', () => {
        const color = box.style.backgroundColor; // get clicked color
        const text = txtCard.innerText.trim(); // get entered text

        if (text === '') {
            alert('Please enter text!');
            return;
        }

        // Create ticket div
        const ticket = document.createElement('div');
        ticket.className = 'ticket';
        ticket.contentEditable = true;
        ticket.style.backgroundColor = color;
        ticket.innerHTML = `
            ${text}
            <div class="ticket-box">X</div>
        `;
        // ${text} = add dynamically txt inside the text-card
        // Add delete functionality
        ticket.querySelector('.ticket-box').addEventListener('click', () => {
            ticket.remove();
        });

        // Append ticket to container
        container.appendChild(ticket);

        // Clear input after creating ticket
        txtCard.innerText = '';
    });
});