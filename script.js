const repositoryList = document.querySelector("#repository-list");
const listStatus = document.querySelector("#list-status");

function formatDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
  }).format(date);
}

function createRepositoryCard(repository) {
  const item = document.createElement("li");
  item.className = "repository-card";

  const link = document.createElement("a");
  link.className = "repository-name";
  link.href = repository.url;
  link.textContent = repository.repository;

  const description = document.createElement("p");
  description.className = "repository-description";
  description.textContent = repository.description;

  const date = document.createElement("time");
  date.className = "repository-date";
  date.dateTime = repository.starredAt;
  date.textContent = `Starred ${formatDate(repository.starredAt)}`;

  item.append(link, description, date);
  return item;
}

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Could not load repositories (${response.status}).`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a list.");
    }

    repositoryList.replaceChildren(...repositories.map(createRepositoryCard));
    listStatus.textContent = repositories.length
      ? ""
      : "No starred repositories yet.";
  } catch (error) {
    listStatus.textContent = "Could not load the repository list. Please try again later.";
    console.error(error);
  }
}

loadRepositories();
