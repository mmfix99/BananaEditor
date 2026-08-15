const create_project_ui = document.getElementById("create_project_ui")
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
    console.log("Ola")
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
        const hbox = document.createElement("dir")
        const hbox1 = document.createElement("dir")
        const hbox2 = document.createElement("dir")
        
        let can_open = true

        del.style.width = "50px"
        del.style.height = "50px"
        del.innerText = "delete"

        del.onclick = function() {
            delete your_projects[key]
            localStorage.setItem("projects", JSON.stringify(your_projects))
            window.location.reload()
            can_open = false
        }
        project.onclick = function() {
            if (can_open === true) {
                window.location.href = "editor.html"
            }
        }

        project.className = "project"
        v.innerText = "Name: \n " + key + "Version: " + your_projects[key]["version"] || "version"

        hbox.className = "hbox"
        hbox1.className = "hbox"
        hbox2.className = "hbox"
        del.className = "button"
        // del.id = "add_button"

        projects.appendChild(project)
        project.appendChild(hbox)

        hbox.appendChild(hbox1)
        hbox.appendChild(hbox2)
        hbox1.appendChild(v)
        hbox2.appendChild(del)
    }
}

show_projects()

name.addEventListener("input", () => input(name))
version.addEventListener("input", () => input(version))