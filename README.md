## Interactive Personal Blog Platform
This project is a blog platform using HTML, CSS, and JavaScript. It allows a user to write thoughts with a title and content, validate empty fields with custom red error messages, save entries directly inside the browser using localStorage, view all published posts dynamically, edit existing posts, and delete posts without needing a backend database.

### Reflection on Development Process, Challenges, and Solutions 
Building this interactive personal blog platform helped me understand how HTML, CSS, and JavaScript work together in the browser. First, I created the HTML structure with a form and a section for posts, and I styled the error messages in red so users notice them easily. Next, I wrote the JavaScript logic step by step. My biggest challenge was handling edits and deletions on buttons created dynamically after the page loaded. At first, clicking those buttons did nothing because they did not exist initially. I overcame this problem by using event delegation on the main postsContainer element and storing each post identification number inside a data-id attribute. Another challenge was keeping posts saved after refreshing the page. I solved this by creating helper functions using JSON.stringify and JSON.parse with localStorage. Testing each feature confirmed that creating, editing, validating, and deleting posts worked smoothly.

### How to Run the Application 
No special installation or server is required to run this application. Follow these simple steps:
1.	Download or clone the project folder containing index.html, styles.css, and script.js.
2.	Make sure all three files are saved inside the exact same folder.
3.	Double-click the index.html file to open it in any modern web browser such as Google Chrome, Microsoft Edge, or Firefox.
4.	Start writing, editing, and deleting your personal blog posts immediately.

## Known Issues and Unimplemented Features
.1.	The current design uses basic colors and layout, so visual styling and mobile responsiveness could be improved in future updates.
.2.	There is no confirmation pop-up window before deleting a post, which means clicking Delete removes the post immediately.
.3.	Posts cannot be searched or filtered by title or date yet.

