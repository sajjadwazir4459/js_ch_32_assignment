function GreetingApp() {
    let d = new Date();
    let Hrs = d.getHours();
    let Mins = d.getMinutes();


    if (Hrs >= 5 && Hrs < 12) {
        Time = "Good Morning...!";
    }
    else if (Hrs >= 12 && Hrs < 17) {
        Time = "Good Afternoon...!";
    }
    else if (Hrs >= 17 && Hrs < 21) {
        Time = "Good Evening...!";
    }
    else {
        Time = "Good Night...!";
    }

    alert(Time);
}
GreetingApp();