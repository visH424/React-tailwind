🚀 Features

🌐 Fetches images dynamically from Picsum Photos API
.

🎞️ GSAP hover animations — smooth and realistic scaling & elevation effects.

💡 Responsive grid layout using Tailwind CSS.

⚙️ Auto-fetch on load — images appear automatically when the page loads.

🔄 Reusable Component — easy to plug into any React project.

🧰 Tech Stack

⚛️ React JS

💨 Tailwind CSS

🎬 GSAP (GreenSock Animation Platform)

🌈 Picsum Photos API

📸 Preview

Hover over the images to see them pop out with GSAP animations.
(You can add your project’s screenshot here 👇)

[ Add your project screenshot here ]

🧠 How It Works

On component mount, an async function fetches image data from the API.

All image data is stored inside a React state array.

Each image is rendered using .map() inside a responsive grid.

GSAP adds a hover animation — scale up and shadow effect on each card.

The animation resets when the cursor leaves the image.

📦 Installation

Clone this repository and install dependencies:

git clone https://github.com/yourusername/vish-image-gallery.git
cd vish-image-gallery
npm install
npm run dev

🖋️ Code Highlights
// GSAP hover effect
const handleEnter = (index) => {
  gsap.to(cardRefs.current[index], {
    scale: 1.15,
    y: -20,
    duration: 0.4,
    ease: "power3.out",
    boxShadow: "0px 15px 30px rgba(0,0,0,0.3)",
  });
};

🌟 Future Enhancements

🖱️ Click-to-zoom popup using GSAP

💖 Add image like/favorite feature

🔍 Search bar for filtering images

🌓 Dark mode toggle

👨‍💻 Author
Developed by: Vishal Kumar 💫
Frontend Developer | React Enthusiast | Animation Lover

Developed by: Vishal Kumar 💫
Frontend Developer | React Enthusiast | Animation Lover
