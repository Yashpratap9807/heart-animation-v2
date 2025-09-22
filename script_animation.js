document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('heart-container');

    // =========================================================
    //  TOGGLE HERE TO SWITCH BETWEEN RANDOM AND SINGLE MESSAGE
    // =========================================================
    const useRandomMessage = true; 
    // Set to 'true' for a random message, or 'false' for a single message.

    // =========================================================
    //  YOUR MESSAGES
    // =========================================================
    // The list of 20 random messages
    const messages = [
        "I'm not a photographer, but I can totally picture us together.",
        "I could spend forever just listening to you talk about your day.",
        "Your smile is the best part of my day.",
        "You make Mondays feel like Fridays.",
        "Are you a parking ticket? Because you've got 'fine' written all over you.",
        "Do you have a map? I keep getting lost in your eyes.",
        "Is your name Google? Because you have everything I've been searching for.",
        "Are you a magician? Because whenever I look at you, everyone else disappears.",
        "I must be a snowflake, because I've fallen for you.",
        "I'm not a organ donor, but I'd happily give you my heart.",
        "Do you believe in love at first sight, or should I walk by again?",
        "If you were a vegetable, you’d be a cute-cumber.",
        "Excuse me, but I think you dropped something: my jaw.",
        "Can I follow you home? My parents always told me to follow my dreams.",
        "You're so sweet, you're giving me a toothache.",
        "Are you an alien? Because you just abducted my heart.",
        "I'm not flirting, I'm just extra friendly to someone who is extra attractive.",
        "My heart beats faster every time I see you.",
        "You look familiar. Weren't we together in a past life?",
        "If beauty were time, you’d be an eternity."
    ];

    // The single, specific message
    const singleMessage = "You make Mondays feel like Fridays.";

    let messageToDisplay;
    if (useRandomMessage) {
        // Pick a random message from the list
        messageToDisplay = messages[Math.floor(Math.random() * messages.length)];
    } else {
        // Use the single message
        messageToDisplay = singleMessage;
    }

    // Create a new h1 element and add the message
    const welcomeText = document.createElement('h1');
    welcomeText.classList.add('welcome-text');
    welcomeText.textContent = messageToDisplay;
    container.appendChild(welcomeText);

    container.addEventListener('click', (e) => {
        if (welcomeText) {
            welcomeText.remove();
        }

        const heart = document.createElement('div');
        heart.classList.add('heart');
        container.appendChild(heart);

        const rect = container.getBoundingClientRect();
        heart.style.left = `${e.clientX - rect.left - heart.offsetWidth / 2}px`;
        heart.style.top = `${e.clientY - rect.top - heart.offsetHeight / 2}px`;
        
        setTimeout(() => {
            heart.classList.add('beat');
            heart.style.animation = 'fly-up 2s ease-out forwards';
        }, 10);

        heart.addEventListener('animationend', () => {
            heart.remove();
        });
    });
});