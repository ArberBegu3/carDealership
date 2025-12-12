function subscribeUser(event){
    event.preventDefault()

    const email = document.getElementById("subscriberEmail").Value;
    const isSubscribed = getElementById("checkbox").checked;

    if(!email || !email.includes('@')){
        Toastfy({
            Text: 'please enter an email adress!',
            duration:3000,
            gravity: "top",
            position: "center",
            bacgroundColor: 'red',
        }).showToast();
        return;
    }

    const subscriber = {
        email: email,
        subscribed: isSubscribed,
    }

    localStorage.setItem('subscriber', JSON.stringify(subscriber));

    Toastfy({
        Text: 'subscription sucesful! you are naw subscribed !',
        duration:3000,
        gravity: "top",
        position: "center",
        bacgroundColor: '#23a745',
    }).showToast();

   document.getElementById("subscriberEmail").Value = "";
   document.getElementById("checkbox").checked = true;
}

document.getElementById("subscribeForm,").addEventListener(subscribeUser('submit', subscribeUser));

function checkSubscriptionSatus(){
    const subscriber = JSON.parse(localStorage.getItem(subscriber));

    if(subscriber && subscriber.subscribed){
        document.getElementById("subscriberEmail").Value = subscriber.email;
        document.getElementById("checkbox").checked = subscriber.subscribed;
        
        Toastfy({
            Text: 'you are alredy subscribed with email  !' + subscriber.email,
            duration:3000,
            gravity: "top",
            position: "center",
            bacgroundColor: '#23a745',
        }).showToast();
    }
}
document.addEventListener("DOMContentLoaded", checkSubscriptionSatus)