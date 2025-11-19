
SIMPLE DIGITAL CLOCK:

A lightweight JavaScript project that displays a real-time digital clock with optional features like a 12h/24h toggle, and custom background upload.
Great for beginners learning DOM manipulation, Date(), and setInterval().


FEATURES:
Live digital clock (updates every second)

12-hour / 24-hour mode toggle

Simple alarm (time-based alert)

User-uploaded background image

Responsive, minimal UI

Clean and easy-to-read code


HOW IT WORKS:
1. Time Display

Uses JavaScript Date() to get hours, minutes, seconds

Formats numbers using padStart()

Updates every second using setInterval()

2. 12h / 24h Toggle

A boolean (is12) switches display format

Updates instantly on button click


3. Custom Background Upload

User picks an image from their device (input type="file")

JavaScript reads the file using FileReader

Applies it as:

body.style.backgroundImage = `url(${imageURL})`;


TECHNOLOGIES USED:

HTML5

CSS3

JavaScript (Vanilla JS)


HOW TO USE:

Clone the repo:

git clone https://github.com/your-username/digital-clock


Open index.html in your browser

Use the UI buttons to:

Switch time format

Upload a background image

Background Upload Code Example
const fileInput = document.getElementById("bgUpload");

fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  const reader = new FileReader();

  reader.onload = () => {
    document.body.style.backgroundImage = `url(${reader.result})`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
  };

  if (file) reader.readAsDataURL(file);
});


FUTURE IMPROVEMENTS:

Alarm

Custom alarm sounds

Theme switcher (dark/light)

Smooth background fade animation

Save user preferences to localStorage