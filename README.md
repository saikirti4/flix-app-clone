💖 Cinematic Flix Clone: Where Style Meets Streaming 🎬
Welcome to the Cinematic Flix Clone! This isn't just a basic clone; it's a stylish, high-contrast streaming homepage designed to grab attention. We’ve built it with a sharp, cinematic black background accented by vibrant neon pink/fuchsia—giving it a truly premium, modern feel.

It’s built from the ground up using React, Tailwind CSS, and the magic of Framer Motion for silky-smooth interactions.

✨ Why This App Stands Out (The Features)
Premium Vibe: The high-contrast black and pink palette delivers an elegant, stand-out aesthetic that feels far more engaging than a typical dark mode.

Interactive 3D Movie Cards: Forget boring flat images! We use Framer Motion to add a subtle, satisfying 3D tilt and shadow effect when you hover over any movie poster. They literally pop off the screen.

Dynamic Hero Section: The auto-playing featured slider uses smooth Framer Motion transitions and a gorgeous glassmorphism panel. Plus, the "Watch Now" button has a fun, subtle pulse animation to draw the user's eye.

Real Data: The movie rows aren't just placeholders! They're populated using actual film data fetched from the OMDb API.

Simplicity and Portability: To make deployment and sharing as easy as possible, the entire application—all components, styles, and logic—is neatly bundled into a single src/App.jsx file.

🚀 Ready to Dive In? (Getting Started)
Getting this project running on your machine is quick and easy.

What You'll Need (Prerequisites)
You just need Node.js (which includes npm) installed on your system.

Installation Steps
Grab the Code: Clone the repository to your machine and jump into the directory.

git clone [https://github.com/saikirti4/flix-app-clone.git](https://github.com/saikirti4/flix-app-clone.git)
cd flix-app-clone

Install the Libraries: This command pulls down everything you need: React, Tailwind, and the super-cool Framer Motion.

npm install
npm install framer-motion

Fire It Up!: Start the local development server.

npm run dev

Your brand new streaming homepage should open right up in your browser, usually at http://localhost:5173.

🛠️ Under the Hood (Project Structure)
Since we went with the clean, single-file architecture, the core project relies on these files:

File

Description

src/App.jsx

The Master File! This contains all the React state, API fetching logic, and the code for every component (Navbar, HeroSlider, MovieRow, MovieCard).

tailwind.config.js

Tells Tailwind where to look for your CSS classes so it can build the styles correctly.

src/index.css

The entry point for our global styles, setting up the basic theme and importing the necessary Tailwind directives.

⚙️ A Quick Note on the API
The app uses the OMDb API to pull real movie information.

API Key: The OMDb API Key (1f5dc5b9) is currently sitting inside your src/App.jsx file.

const OMDB_API_KEY = "1f5dc5b9";
