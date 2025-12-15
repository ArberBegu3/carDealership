// Function to handle subscription
function subscribeUser(event) {
    event.preventDefault();

    const email = document.getElementById("subscriberEmail").value; // lowercase 'value'
    const isSubscribed = document.getElementById("checkbox").checked; // missing 'document'

    if (!email || !email.includes('@')) {
        Toastify({
            text: 'Please enter a valid email address!',
            duration: 3000,
            gravity: "top",
            position: "center",
            backgroundColor: 'red', // fixed spelling
        }).showToast();
        return;
    }

    const subscriber = {
        email: email,
        subscribed: isSubscribed,
    };

    localStorage.setItem('subscriber', JSON.stringify(subscriber));

    Toastify({
        text: 'Subscription successful! You are now subscribed!',
        duration: 3000,
        gravity: "top",
        position: "center",
        backgroundColor: '#23a745', // fixed spelling
    }).showToast();

    document.getElementById("subscriberEmail").value = ""; // lowercase 'value'
    document.getElementById("checkbox").checked = true;
}

// Attach the submit event correctly
const form = document.getElementById("subscribeForm");
if (form) {
    form.addEventListener("submit", subscribeUser); // pass function reference
}

// Function to check subscription status
function checkSubscriptionStatus() {
    const subscriber = JSON.parse(localStorage.getItem('subscriber')); // 'subscriber' string

    if (subscriber && subscriber.subscribed) {
        document.getElementById("subscriberEmail").value = subscriber.email; // lowercase 'value'
        document.getElementById("checkbox").checked = subscriber.subscribed;

        Toastify({
            text: 'You are already subscribed with email: ' + subscriber.email,
            duration: 3000,
            gravity: "top",
            position: "center",
            backgroundColor: '#23a745', // fixed spelling
        }).showToast();
    }
}

// Run after DOM loads
document.addEventListener("DOMContentLoaded", checkSubscriptionStatus);
