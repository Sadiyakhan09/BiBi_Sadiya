// script.js
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thanks for your message! I’ll get back to you soon.");
  this.reset();
});
// GitHub Projects Fetcher
const username = "Sadiyakhan09"; // your GitHub username
const container = document.getElementById("projects-list");

fetch(`https://api.github.com/users/${username}/repos`)
  .then((res) => res.json())
  .then((repos) => {
    repos.forEach((repo) => {
      const project = document.createElement("div");
      project.className = "project";
      project.setAttribute("data-aos", "fade-up");
      project.innerHTML = `
        <h3>${repo.name}</h3>
        <p>${repo.description ? repo.description : "No description provided."}</p>
        <a href="${repo.html_url}" target="_blank">View on GitHub</a>
      `;
      container.appendChild(project);
    });
  })
  .catch((err) => {
    container.innerHTML = "<p>Unable to load projects. Try again later.</p>";
    console.error(err);
  });
