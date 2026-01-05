# Gesture-Driven Particle Morphing System

A **hand-controlled 3D particle system** built with **Three.js** and **MediaPipe Hands**.  
Interact with particles in real-time using hand gestures! Morph between shapes like **heart, flower, Saturn, and burst** by swiping or pinching in front of your webcam.

---

## 🌟 Features

- **Gesture-based control**: Use your hand to control particle shapes and colors.
- **Morphing shapes**: Smoothly morph between multiple 3D particle templates.
- **Real-time rendering**: Powered by Three.js and WebGL for high performance.
- **Interactive colors & expansion**: Pinch to change color mix, move fingers to expand shapes.
- **Lightweight**: Runs in a modern browser without installation.

---

## 🖥️ Demo

> Open `index.html` in your browser with **Live Server** or a local server.  
> Make sure your webcam is enabled.

---

## 📁 Project Structure

project/
│
├─ index.html # Main HTML file
├─ css/
│ └─ style.css # Styles for canvas and webcam
├─ js/
│ ├─ main.js # Main script for Three.js, particles, gestures
│ └─ shaders.js # Vertex & fragment shaders
└─ README.md # Project documentation

yaml
Copy code

---

## ⚡ Usage

1. **Clone the repository:**

```bash
git clone https://github.com/mdzeeshan767/Gesture-Driven-Particle-Morphing-System.-.git
cd Gesture-Driven-Particle-Morphing-System
Open index.html with a browser or VS Code Live Server.

Grant webcam access when prompted.

Control particles with hand gestures:

Swipe left/right → Change shape template

Pinch fingers → Adjust color mix

Move fingers → Adjust particle expansion

🛠️ Technologies Used
Three.js – 3D rendering library

MediaPipe Hands – Hand tracking

HTML, CSS, JavaScript – Web front-end

🎨 Particle Templates
Heart

Flower

Saturn

Burst

Smoothly morph between any two templates in real-time.

💡 Tips
For best performance, use a modern browser (Chrome, Edge, Firefox).

Ensure good lighting for MediaPipe hand tracking.

Adjust your webcam distance for accurate hand gestures.

