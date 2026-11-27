let blogPosts = [];
let currentlyEditingPostId = null;
const STORAGE_KEY = "my_personal_blog_posts";
const postForm = document.querySelector("#post-form");
const formHeading = document.querySelector("#form-heading");
const titleInput = document.querySelector("#post-title");
const contentInput = document.querySelector("#post-content");
const titleErrorSpan = document.querySelector("#title-error");
const contentErrorSpan = document.querySelector("#content-error");
const submitButton = document.querySelector("#submit-btn");
const cancelEditButton = document.querySelector("#cancel-edit-btn");
const postsContainer = document.querySelector("#posts-container");
//localStorage
function savePostsToLocalStorage() {
    const postsAsText = JSON.stringify(blogPosts);
    localStorage.setItem(STORAGE_KEY, postsAsText);
}
//localStorage
function loadPostsFromLocalStorage() {
    const savedText = localStorage.getItem(STORAGE_KEY);
    if (savedText !== null) {
        
        blogPosts = JSON.parse(savedText);
    } else {
        
        blogPosts = [];
    }
}
// ayuda
function generateUniqueId() {
    return String(Date.now());
}

function getCurrentFormattedDate() {
    const now = new Date();
    return now.toLocaleString("en-US");
}

function clearValidationErrors() {
    titleErrorSpan.textContent = "";
    contentErrorSpan.textContent = "";
}
function validateFormInputs() {
    clearValidationErrors();
    let isFormValid = true;
    const cleanTitle = titleInput.value.trim();
    const cleanContent = contentInput.value.trim();
    
    if (cleanTitle === "") {
        titleErrorSpan.textContent = "Please enter a title for your blog post.";
        
        isFormValid = false;
    }
    
    if (cleanContent === "") {
        
        contentErrorSpan.textContent = "Please write some content before publishing.";
        
        isFormValid = false;
    }
    
    
    return isFormValid;
}

function renderAllPosts() {
    postsContainer.innerHTML = "";
    if (blogPosts.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No blog posts yet. Write your first post above!";
        postsContainer.appendChild(emptyMessage);
        
        return;
    }
    
    
    for (let i = 0; i < blogPosts.length; i++) {
        
        const currentPost = blogPosts[i];
    
        const postCard = document.createElement("div");
        // Le ponemos la clase CSS "post-card" para que tenga bordes y estilo.
        postCard.classList.add("post-card");
        
        postCard.setAttribute("data-id", currentPost.id);
        
        
        const postTitleElement = document.createElement("h3");
        
        postTitleElement.textContent = currentPost.title;
        
        
        const postDateElement = document.createElement("small");
        postDateElement.classList.add("post-date");
        postDateElement.textContent = "Posted on: " + currentPost.timestamp;
        
        
        const postContentElement = document.createElement("p");
        postContentElement.textContent = currentPost.content;
        
        
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.classList.add("edit-btn");
        
        editButton.setAttribute("data-id", currentPost.id);
        
        
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");
        
        deleteButton.setAttribute("data-id", currentPost.id);
        
        
        postCard.appendChild(postTitleElement);
        postCard.appendChild(postDateElement);
        postCard.appendChild(postContentElement);
        postCard.appendChild(editButton);
        postCard.appendChild(deleteButton);
        
        
        postsContainer.appendChild(postCard);
    }
}

postForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const isValid = validateFormInputs();
    if (isValid === false) {
        return;
    }
    
    
    const enteredTitle = titleInput.value.trim();
    const enteredContent = contentInput.value.trim();
    
    
    if (currentlyEditingPostId === null) {
    
        const newPost = {
            id: generateUniqueId(),
            title: enteredTitle,
            content: enteredContent,
            timestamp: getCurrentFormattedDate()
        };
        
        
        blogPosts.unshift(newPost);
        
    } else {
        
        
        
        for (let i = 0; i < blogPosts.length; i++) {
            if (blogPosts[i].id === currentlyEditingPostId) {
                
                blogPosts[i].title = enteredTitle;
                
                blogPosts[i].content = enteredContent;
                
                blogPosts[i].timestamp = getCurrentFormattedDate() + " (Edited)";
                
                break;
            }
        }
        
        
        exitEditMode();
    }
    
    
    savePostsToLocalStorage();
    
    
    renderAllPosts();
    
    
    postForm.reset();
});
// ok
function startEditMode(postIdToEdit) {
    
    for (let i = 0; i < blogPosts.length; i++) {
        if (blogPosts[i].id === postIdToEdit) {
            
            currentlyEditingPostId = postIdToEdit;
            
            
            titleInput.value = blogPosts[i].title;
            contentInput.value = blogPosts[i].content;
            
            
            formHeading.textContent = "Edit Post";
            submitButton.textContent = "Update Post";
            
            
            cancelEditButton.classList.remove("hidden");
            
            
            clearValidationErrors();
            
            
            window.scrollTo({ top: 0, behavior: "smooth" });
            break;
        }
    }
}
function exitEditMode() {
    
    currentlyEditingPostId = null;
    
    formHeading.textContent = "Create a New Post";
    submitButton.textContent = "Publish Post";
    
    cancelEditButton.classList.add("hidden");
    
    postForm.reset();
    clearValidationErrors();
}
cancelEditButton.addEventListener("click", function() {
    exitEditMode();
});
function deletePostById(postIdToDelete) {
    
    if (currentlyEditingPostId === postIdToDelete) {
        exitEditMode();
    }
    
    
    const updatedPostsList = [];
    
    for (let i = 0; i < blogPosts.length; i++) {
        
        if (blogPosts[i].id !== postIdToDelete) {
            updatedPostsList.push(blogPosts[i]);
        }
    }
    
    
    blogPosts = updatedPostsList;
    
    
    savePostsToLocalStorage();
    
    
    renderAllPosts();
}
postsContainer.addEventListener("click", function(event) {
    
    const clickedElement = event.target;
    
    
    if (clickedElement.classList.contains("delete-btn")) {
        
        const idToDelete = clickedElement.getAttribute("data-id");
        
        deletePostById(idToDelete);
    }
    
    
    if (clickedElement.classList.contains("edit-btn")) {
        
        const idToEdit = clickedElement.getAttribute("data-id");
        
        startEditMode(idToEdit);
    }
});
loadPostsFromLocalStorage();
renderAllPosts();