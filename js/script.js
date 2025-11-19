
const displayClock = document.querySelector('#displayClock');
const switchTimeFormat = document.getElementById('toggle');

    
let is12 = false; // default 24-hour

function digitalclock(){
    const now = new Date();
        let hours = now.getHours();
        let minutes = String(now.getMinutes()).padStart(2, "0");
        let seconds = String(now.getSeconds()).padStart(2, "0");
        let ampm = "";

    //return to 12-hour when click switchTimeFormat
    if(is12){
        ampm = hours >= 12 ? "PM" : "AM";
        hours = ((hours + 11) % 12) + 1;//return to hour 1 when it gets to 12 
        hours = String(hours).padStart(2, "0");//add "0" when it is single digit
        displayClock.innerHTML = `${hours} : ${minutes} : ${seconds} ${ampm}`;
    }else{
        displayClock.innerHTML = `${String(hours).padStart(2, "0")} : ${minutes} : ${seconds}`;
    }
      
}setInterval(digitalclock, 1000);


switchTimeFormat.addEventListener('click', () => {

    is12 = !is12; // flip between true/false
    digitalclock();
})

const displayDate = document.getElementById('displayDate');

function currentDate() {
    const now = new Date();
    const day = now.getDate();
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const month = months[now.getMonth()];
    const year = now.getFullYear();

    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const weekday = weekdays[now.getDay()];

    displayDate.innerHTML = `${weekday} ${day} ${month} ${year}`;
}currentDate();


//to upload background image
const uploadBtn = document.getElementById("uploadBtn");
const bgUpload = document.getElementById("bgUpload");

uploadBtn.addEventListener("click", () => {
    bgUpload.click(); // open file selector
});

bgUpload.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
        document.body.style.backgroundImage = `url('${reader.result}')`;
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundPosition = "center";
        document.body.style.backgroundRepeat = "no-repeat";
    };

    reader.readAsDataURL(file);
});
