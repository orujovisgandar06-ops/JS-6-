const json = document.querySelector("#json");
const load = document.querySelector("#load");
const exportBtn = document.querySelector("#export");
const save = document.querySelector("#save");
const list = document.querySelector("#list");
const result = document.querySelector("#result");

let members = [];

load.addEventListener("click", function() {
    try {
        const data = JSON.parse(json.value);

        if (!Array.isArray(data)) {
            throw new Error("Это не массив");
        }

        for (let i = 0; i < data.length; i++) {
            if (!data[i] || typeof data[i].name !== "string" || typeof data[i].hp !== "number") {
                throw new Error("Неверные данные");
            }
        }

        members = data;
        list.innerHTML = "";

        for (let i = 0; i < members.length; i++) {
            const card = document.createElement("div");
            card.classList.add("card");

            const name = document.createElement("h3");
            name.textContent = members[i].name;

            const hp = document.createElement("p");
            hp.textContent = "Здоровье: " + members[i].hp;

            card.append(name, hp);
            list.append(card);
        }

        result.textContent = "JSON прочитан";

    } catch (error) {
        result.textContent = "Ошибка: " + error.message;
    }
});

exportBtn.addEventListener("click", function() {
    json.value = JSON.stringify(members, null, 2);
    result.textContent = "JSON получен";
});

save.addEventListener("click", function() {
    localStorage.setItem("members", JSON.stringify(members));
    result.textContent = "Данные сохранены";
});

