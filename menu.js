const create_project_ui = document.getElementById("create_project")
const name = document.getElementById("name")
const version = document.getElementById("version")
const projects = document.getElementById("projects")

let my_project_data = {
    name: "",
    version: "",
}
let your_projects = {
}

function create_project() {
    create_project_ui.style.display = "block"
}

function delete_project() {
    console.log("ola")
}

function create() {
    hide_create_project_ui()
    if (Object.hasOwn(projects, my_project_data["name"]) == false || my_project_data["name"]) {
        your_projects[my_project_data["name"]] = {version:my_project_data["version"]}
        localStorage.setItem("projects", JSON.stringify(your_projects))
    }
    window.location.reload()
}
function cancel() {
    hide_create_project_ui()
}

function hide_create_project_ui() {
    create_project_ui.style.display = "none"
    name.value = ""
    version.value = ""
}

function input(obj) {
    my_project_data[obj.id] = obj.value
}

function show_projects() {
    your_projects = JSON.parse(localStorage.getItem("projects")) || your_projects

    for (let key in your_projects) {
        const project = document.createElement("button")
        const del = document.createElement("button")
        const v = document.createElement("p")
        del.onclick = function() {
            console.log("ola")
        }
        project.onclick = function() {
            window.location.href = "editor.html";
        }
        v.innerText = your_projects[key]["version"] || "version"
        project.className = "project"
        project.innerText = key
        projects.appendChild(project)
        project.appendChild(v)
        project.appendChild(del)
    }
}

show_projects()

name.addEventListener("input", () => input(name))
version.addEventListener("input", () => input(version))