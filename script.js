const postButton = document.getElementById("postButton");
const postInput = document.getElementById("postInput");
const feed = document.getElementById("feed");

postButton.addEventListener("click", () => {
    const text = postInput.value.trim();
    if (text) {
        const post = document.createElement("div");
        post.className = "post";
        post.textContent = text;
        feed.prepend(post);
        postInput.value = "";
    }
});
