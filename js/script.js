document.addEventListener("DOMContentLoaded", () => {
    // 1. Time-based Greeting
    const hour = new Date().getHours();
    let greeting;
    
    if (hour < 12) greeting = "Good Morning!";
    else if (hour < 18) greeting = "Good Afternoon!";
    else greeting = "Good Evening!";

    console.log(`${greeting} Welcome to my portfolio.`);

    // 2. Simple Form Submission Alert
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Thanks for reaching out! (Note: No backend is connected yet).");
        form.reset();
    });
});
