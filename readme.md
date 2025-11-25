# 📸 Image Gallery Project

A simple and responsive Image Gallery built using HTML, CSS Grid, and JavaScript. It displays images in a grid layout with hover zoom animation and opens a modal popup when an image is clicked. This project was created as part of Assignment 3.

## 🚀 Features
- Responsive CSS Grid image layout  
- Hover zoom animation  
- Modal popup to view images  
- Close popup by clicking outside or pressing ESC  
- Clean and simple UI  
- Easy to add new images

## 🛠 Technologies Used
- HTML5  
- CSS3 (Grid + Transitions)  
- JavaScript (DOM + Modal)

## 📁 Project Structure
mage-gallery/
│── index.html
│── README.md
│
├── css/
│ └── styles.css
│
├── js/
│ └── script.js
│
└── images/
├── img1.jpg
├── img2.jpg
└── (your images)

## 🖼 How to Add Your Images
1. Add your photos inside the **images/** folder.  
2. Open **index.html** and add this block inside the `<section class="gallery">`:

```html
<figure class="card">
  <img src="images/myphoto.jpg" alt="My Photo" data-full="images/myphoto.jpg">
  <figcaption>My Photo</figcaption>
</figure>
Save → Refresh → Your image appears in the grid.

▶️ How to Run the Project

Open index.html in your browser.

Method 2 (VS Code Live Server):

Open project in VS Code

Install Live Server extension

Right-click index.html

Click Open with Live Server