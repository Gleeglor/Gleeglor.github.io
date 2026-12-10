// Loads the shared project navbar at the top of the page.
document.addEventListener("DOMContentLoaded", async () => {
    const response = await fetch("components/navbar-project.html");
    if (!response.ok) return;
    document.body.insertAdjacentHTML("afterbegin", await response.text());
});
