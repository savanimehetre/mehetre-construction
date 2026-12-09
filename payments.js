const jcbRecords = JSON.parse(
    localStorage.getItem("jcbRecords")
) || [];

const poklandRecords = JSON.parse(
    localStorage.getItem("poklandRecords")
) || [];

let receivedPayments = JSON.parse(
    localStorage.getItem("receivedPayments")
) || {};

const paymentRecords = document.getElementById("paymentRecords");

function savePayments() {
    localStorage.setItem(
        "receivedPayments",
        JSON.stringify(receivedPayments)
    );
}

function displayPayments() {
    paymentRecords.innerHTML = "";

    let totalAmount = 0;
    let totalReceived = 0;

    let allRecords = [
        ...jcbRecords.map(record => ({...record, machine: "JCB"})),
        ...poklandRecords.map(record => ({...record, machine: "Pokland"}))
    ];

    allRecords.forEach(record => {
        let key = record.machine + "_" + record.id;

        let amount = Number(record.payment);
        let received = Number(receivedPayments[key] || 0);
        let remaining = amount - received;

        totalAmount += amount;
        totalReceived += received;

        let card = document.createElement("div");
        card.className = "customer-card";

        let details = document.createElement("p");

        details.textContent =
            "Machine: " + record.machine +
            " | Customer: " + record.customer +
            " | Work Amount: ₹" + amount +
            " | Received: ₹" + received +
            " | Remaining: ₹" + remaining;

        let input = document.createElement("input");
        input.type = "number";
        input.min = "0";
        input.max = remaining;
        input.placeholder = "Enter received payment";

        let button = document.createElement("button");
        button.textContent = "Save Payment";

        button.onclick = function() {
            let newPayment = Number(input.value);

            if (!Number.isFinite(newPayment) ||
                newPayment <= 0 ||
                newPayment > remaining) {
                alert("Please enter a valid payment amount.");
                return;
            }

            receivedPayments[key] = received + newPayment;

            savePayments();
            displayPayments();

            alert("Payment Saved Successfully!");
        };

        card.appendChild(details);

        if (remaining > 0) {
            card.appendChild(input);
            card.appendChild(button);
        } else {
            let paid = document.createElement("p");
            paid.textContent = "Payment Fully Received!";
            card.appendChild(paid);
        }

        paymentRecords.appendChild(card);
    });

    document.getElementById("totalAmount").textContent =
        "₹" + totalAmount.toFixed(2);

    document.getElementById("receivedAmount").textContent =
        "₹" + totalReceived.toFixed(2);

    document.getElementById("remainingAmount").textContent =
        "₹" + (totalAmount - totalReceived).toFixed(2);
}

displayPayments();