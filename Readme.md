 <div align="center">

 🖼️ Image Fetching Using API

### Explore & Display Images Dynamically!

A simple and interactive web application that fetches and displays images dynamically using JavaScript Fetch API.

![HTML5](https://img.shields.io/badge/HTML5-Structure-orange?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Styling-blue?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Functionality-yellow?style=for-the-badge&logo=javascript&logoColor=black)
![API](https://img.shields.io/badge/API-Integration-purple?style=for-the-badge)

</div>



 ✨ About the Project

The **Image Fetching Using API** project is a web application that retrieves images from an external API and displays them dynamically on a webpage.

Instead of manually adding images to HTML, JavaScript fetches image data from an API and displays it using DOM manipulation.

This project is useful for learning API integration, asynchronous JavaScript, and dynamic content rendering.

 🚀 Features

- 🖼️ Fetch images dynamically from an API.
- 🌐 Connect to an external API.
- ⚡ Display images without refreshing the webpage.
- 🎨 Attractive and user-friendly interface.
- 📱 Responsive image display.
- 🔄 Load new images using JavaScript.
- 🛠️ Handle API responses and errors.

 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Creates the webpage structure. |
| CSS3 | Styles the layout and image gallery. |
| JavaScript | Fetches API data and displays images. |
| Fetch API | Makes HTTP requests to retrieve image data. |
| JSON | Handles API response data. |

📂 Project Structure


Image-Fetching-API/
│
├── index.html
├── style.css
└── script.js


 💻 How to Run the Project

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Make sure HTML, CSS, and JavaScript files are connected.
4. Open `index.html` using the VS Code Live Server extension.
5. Click the button to fetch images from the API.
6. View the dynamically displayed images.

 ⚙️ How It Works

1. **HTML:** Creates the webpage structure and image display section.
2. **CSS:** Styles the image cards, layout, and buttons.
3. **JavaScript:** Sends requests to the API and handles the response.
4. **Fetch API:** Retrieves image information from the external server.
5. **DOM Manipulation:** Displays the fetched images dynamically.

 📚 JavaScript Concepts Used

- Fetch API
- Promises
- Async and Await
- `.then()` and `.catch()`
- JSON
- DOM Manipulation
- `createElement()`
- `appendChild()`
- `addEventListener()`
- Error Handling

## 🧑‍💻 Example: Fetch Images Using JavaScript

```javascript
let url = "YOUR_API_URL";

async function fetchImages() {
    try {
        let response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to fetch images");
        }

        let data = await response.json();

        console.log(data);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

fetchImages();
```

> Replace `YOUR_API_URL` with the actual API endpoint used in your project.

 🔮 Future Improvements

- Add image search functionality.
- Add category-wise image filtering.
- Implement pagination or Load More.
- Add image download functionality.
- Display image details.
- Add a loading animation.
- Improve mobile responsiveness.

 👨‍💻 Author

Abhishek Pandya


<div align="center">

### ❤️ Made with HTML, CSS & JavaScript

**Thanks for visiting my project! ⭐**

</div>