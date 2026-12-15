document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault(); 

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let feedback = document.getElementById("formFeedback");

    
    if (name === "" || email === "" || message === "") {
        feedback.style.color = "red";
        feedback.textContent = "Please fill out all fields before submitting.";
    } else if (!email.includes("@") || !email.includes(".")) {
        feedback.style.color = "red";
        feedback.textContent = "Please enter a valid email address.";
    } else {
        feedback.style.color = "green";
        feedback.textContent = "Thank you, " + name + "! Your message/reservation has been received.";
        document.getElementById("contactForm").reset(); 
    }
});
