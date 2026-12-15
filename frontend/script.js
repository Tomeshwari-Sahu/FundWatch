
const form = document.getElementById("fundForm");
const message = document.getElementById("message");

function showMessage(text, success) {
    message.textContent = text;
    message.style.color = success ? "green" : "red";
}

async function loadFunds() {
    try {
        const response = await fetch("/api/funds");

        if (!response.ok) {
            throw new Error("Could not load funds");
        }

        const funds = await response.json();

        const table = document.getElementById("fundTable");
        table.replaceChildren();

        let total = 0;

        funds.forEach(fund => {
            total += fund.amount;

            const row = table.insertRow();

            const values = [
                fund.project,
                fund.source,
                fund.sender,
                "₹" + fund.amount.toLocaleString("en-IN"),
                fund.transactionId,
                fund.purpose
            ];

            values.forEach(value => {
                row.insertCell().textContent = value;
            });
        });

        document.getElementById("totalFunds").textContent =
            "₹" + total.toLocaleString("en-IN");

        document.getElementById("fundCount").textContent =
            funds.length;

    } catch (error) {
        showMessage(error.message, false);
    }
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const fund = {
        project: document.getElementById("project").value,
        source: document.getElementById("source").value,
        sender: document.getElementById("sender").value,
        amount: Number(document.getElementById("amount").value),
        transactionId: document.getElementById("transactionId").value,
        purpose: document.getElementById("purpose").value
    };

    try {
        const response = await fetch("/api/funds", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(fund)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        showMessage("Fund saved successfully!", true);
        form.reset();
        await loadFunds();

    } catch (error) {
        showMessage(error.message, false);
    }
});

loadFunds();
