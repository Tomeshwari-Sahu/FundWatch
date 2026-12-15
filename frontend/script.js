
async function checkBackend() {
    const status = document.getElementById("status");

    try {
        const response = await fetch("/api/health");

        if (!response.ok) {
            throw new Error("Connection failed");
        }

        const data = await response.json();

        status.textContent = data.message;
        status.style.color = "green";

    } catch (error) {
        status.textContent = "Backend connection failed!";
        status.style.color = "red";
    }
}

checkBackend();
