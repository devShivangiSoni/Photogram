// Define the post1 object
let post1 = {
  id: 1,
  author: "John",
  content: "My first Post!",
  likes: 10,
  comments: ["Great post!", "Nice photo!"],
  image: "https://files.codingninjas.in/image2-28694.jpg",
};

// Function to render the post
function renderPosts() {
  // Get container
  const postContainer = document.getElementById("posts");
  console.log("postContainer: ", postContainer);

  // Create post div
  const post = document.createElement("div");
  post.className = "post";

  // Author
  const h3 = document.createElement("h3");
  h3.textContent = post1.author;

  // Image
  const img = document.createElement("img");
  img.src = post1.image;
  img.alt = "Post Image";

  // Content
  const p = document.createElement("p");
  p.textContent = post1.content;

  // Like Button
  const likeBtn = document.createElement("button");
  likeBtn.textContent = "Like";

  likeBtn.addEventListener("click", function () {
    post1.likes++;
    footerDiv.textContent = `Likes: ${post1.likes} Comments: ${post1.comments.length}`;
  });

  // Comment Input
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Write a comment...";

  // Comment Button
  const commentBtn = document.createElement("button");
  commentBtn.textContent = "Comment";

  commentBtn.addEventListener("click", function () {
    if (input.value.trim() === "") {
      alert("write comment");
      return;
    }
    post1.comments.push(input.value);

    const commentP = document.createElement("p");
    commentP.textContent = input.value;

    commentDiv.appendChild(commentP);
    footerDiv.textContent = `Likes: ${post1.likes} Comments: ${post1.comments.length}`;

    input.value = "";
    commentDiv.style.display = "block";
  });

  // Footer
  const footerDiv = document.createElement("div");
  footerDiv.className = "post-footer";
  footerDiv.textContent = `Likes: ${post1.likes} Comments: ${post1.comments.length}`;

  // Comments Container
  const commentDiv = document.createElement("div");
  commentDiv.className = "comments-container";
  commentDiv.style.display = "none";

  // Loop through comments
  for (let i = 0; i < post1.comments.length; i++) {
    const postComment = document.createElement("p");
    postComment.textContent = post1.comments[i];
    commentDiv.appendChild(postComment);
  }

  // Toggle visibility
  footerDiv.addEventListener("click", function () {
    if (commentDiv.style.display === "none") {
      commentDiv.style.display = "block";
    } else {
      commentDiv.style.display = "none";
    }
  });

  // Append elements in correct order
  post.append(h3, img, p, likeBtn, input, commentBtn, footerDiv, commentDiv);

  // Append post to container
  postContainer.appendChild(post);
}

// Call function
renderPosts();
