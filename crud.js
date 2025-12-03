const form = document.getElementById("project-form");
const titleInput = document.getElementById("title");
const imgInput = document.getElementById("img");
const altInput = document.getElementById("alt");
const descInput = document.getElementById("desc");
const skillsInput = document.getElementById("skills");
const linkInput = document.getElementById("link");
const createBtn = document.getElementById("create-local");
const updateBtn = document.getElementById("update-local");
const deleteBtn = document.getElementById("delete-local");

function loadProjects() {
  const stored = localStorage.getItem("projectsLocal");
  return stored ? JSON.parse(stored) : [];
}

function saveProjects(projects) {
  localStorage.setItem("projectsLocal", JSON.stringify(projects));
}

function getFormData() {
  return {
    title: titleInput.value.trim(),
    img: imgInput.value.trim(),
    alt: altInput.value.trim() || titleInput.value.trim(),
    desc: descInput.value.trim(),
    skills: skillsInput.value.trim(), // comma separated string
    link: linkInput.value.trim()
  };
}

// CREATE
createBtn.addEventListener("click", () => {
  const formProject = getFormData();
  if (!formProject.title) {
    alert("Title is required");
    return;
  }

  const localProjects = loadProjects(); // get projectsLocal from local storage
  localProjects.push(formProject); // update projectsLocal with the new project from form input
  saveProjects(localProjects); // set updated projects in local storage with projectsLocal as the key

  alert("Project created. Use Load Local button in projects tab to see it");
  form.reset();
});

// UPDATE (using title)
updateBtn.addEventListener("click", () => {
  const formProject = getFormData();
  if (!formProject.title) {
    alert("Title is required");
    return;
  }

  const localProjects = loadProjects();
  const index = localProjects.findIndex(p => p.title === formProject.title);
  if (index === -1) {
    alert("No project found with that title");
    return;
  }

  localProjects[index] = formProject;
  saveProjects(localProjects);

  alert("Project updated. Use Load Local in projects tab to see changes");
});

// DELETE (using title)
deleteBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  if (!title) {
    alert("Enter a title to delete");
    return;
  }

  const localProjects = loadProjects();
  const filtered = localProjects.filter(p => p.title !== title);

  if (filtered.length === localProjects.length) {
    alert("No project found with that title");
    return;
  }

  saveProjects(filtered);

  alert("Project deleted. Use Load Local in projects tab to see it deleted");
  form.reset();
});

