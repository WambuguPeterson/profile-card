// Your GitHub username
const USERNAME = "WambuguPeterson";

// The list on the screen where the repositories will appear
const list = document.querySelector("#repos");

// Adds one line to the list. With a url, the line becomes a link.
function addLine(text, url) {
  const item = document.createElement("li");
  if (url) {
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = text; // textContent shows text safely, never as HTML
    item.append(link);
  } else {
    item.textContent = text;
  }
  list.append(item);
}

// "async" lets us wait for GitHub without freezing the page
async function loadRepos() {
  try {
    // Ask for the 4 most recently pushed repositories
    const response = await fetch(
      `https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=4`
    );
    // GitHub refused, for example after too many requests in an hour
    if (!response.ok) throw new Error(response.status);

    const repos = await response.json();
    list.textContent = ""; // remove "Loading..."

    if (repos.length === 0) addLine("No public repositories yet.");

    for (const repo of repos) {
      // Some repositories have no main language, so add it only if present
      const language = repo.language ? ` [${repo.language}]` : "";
      addLine(repo.name + language, repo.html_url);
    }
  } catch (error) {
    // Something failed, so still give visitors a way to see your work
    list.textContent = "";
    addLine("Couldn't load. Open GitHub instead.", `https://github.com/${USERNAME}?tab=repositories`);
  }
}

loadRepos();
