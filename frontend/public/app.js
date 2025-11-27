document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("feedbackForm");
    const result = document.getElementById("result");
    const messagesList = document.getElementById("messagesList");

    function loadMessages() {
        messagesList.innerHTML = "";
        const messages = JSON.parse(localStorage.getItem("carRepairRequests") || "[]");

        messages.forEach((msg) => {
            const li = document.createElement("li");
            li.textContent = `${msg.name} (${msg.phone}), ${msg.car}: ${msg.message}`;
            messagesList.appendChild(li);
        });
    }

    loadMessages();

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const request = {
            name: document.getElementById("name").value,
            phone: document.getElementById("email").value,
            car: document.getElementById("car").value,
            message: document.getElementById("message").value,
            date: new Date().toISOString()
        };

        const messages = JSON.parse(localStorage.getItem("carRepairRequests") || "[]");
        messages.push(request);
        localStorage.setItem("carRepairRequests", JSON.stringify(messages));

        result.classList.remove("hidden");

        loadMessages();

        form.reset();
    });
});
