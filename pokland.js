let poklandRecords = JSON.parse(
    localStorage.getItem("poklandRecords")
) || [];

const form = document.getElementById("poklandForm");
const result = document.getElementById("result");
const records = document.getElementById("records");

function saveRecords() {
    localStorage.setItem(
        "poklandRecords",
        JSON.stringify(poklandRecords)
    );
}

function displayRecords() {
    records.innerHTML = "";

    poklandRecords.forEach(function(record) {
        const card = document.createElement("div");
        card.className = "customer-card";

        const details = document.createElement("p");

        details.textContent =
            "Customer: " + record.customer +
            " | Date: " + record.date +
            " | Hours: " + record.hours +
            " | Rate: ₹" + record.rate +
            " | Payment: ₹" + record.payment;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            poklandRecords = poklandRecords.filter(
                item => item.id !== record.id
            );

            saveRecords();
            displayRecords();
        };

        card.appendChild(details);
        card.appendChild(deleteButton);
        records.appendChild(card);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let customer = document.getElementById("customer").value;
    let date = document.getElementById("date").value;
    let start = document.getElementById("start").value;
    let end = document.getElementById("end").value;
    let rate = Number(document.getElementById("rate").value);

    let startTime = start.split(":");
    let endTime = end.split(":");

    let startMinutes =
        Number(startTime[0]) * 60 + Number(startTime[1]);

    let endMinutes =
        Number(endTime[0]) * 60 + Number(endTime[1]);

    if (endMinutes < startMinutes) {
        endMinutes += 1440;
    }

    let totalMinutes = endMinutes - startMinutes;

    if (totalMinutes === 0 || rate <= 0) {
        result.textContent = "Please enter valid time and rate.";
        return;
    }

    let hours = totalMinutes / 60;
    let payment = hours * rate;

    let record = {
        id: Date.now(),
        customer: customer,
        date: date,
        hours: hours.toFixed(2),
        rate: rate,
        payment: payment.toFixed(2)
    };

    poklandRecords.push(record);

    saveRecords();
    displayRecords();

    result.textContent =
        "Total Hours: " + hours.toFixed(2) +
        " | Total Payment: ₹" + payment.toFixed(2);

    form.reset();

    alert("Pokland Record Saved Successfully!");
});

displayRecords();