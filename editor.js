const inspector = document.getElementById("inspector")

function show_inspector() {
    const template = {
        name: ["input", "Name"]
    }
    for (let key in template) {
        const data = template[key]

        let property = document.createElement(data[0])
        let name = document.createElement("v")
        let hbox = document.createElement("dir")

        name.className = "text"
        name.innerText = data[1]
        hbox.className = "hbox"

        if (data[0] == "input") {
            property.placeholder = data[1]
            property.value = "ola"
            property.type = "number"
            property.className = "input"
        }

        hbox.appendChild(name)
        hbox.appendChild(property)
        inspector.appendChild(hbox)
    }
}

show_inspector()