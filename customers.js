
let customers = JSON.parse(
    localStorage.getItem("customers")
) || [];

const form = document.getElementById("customerForm");
const list = document.getElementById("customerList");

function displayCustomers(data = customers) {

    list.innerHTML = "";

    data.forEach((customer, index) => {

        let div = document.createElement("div");
        div.className = "customer-card";

        let details = document.createElement("p");
        details.textContent =
            "Name: " + customer.name +
            " | Mobile: " + customer.mobile +
            " | Village: " + customer.village +
            " | Work: " + customer.work;

        let remove = document.createElement("button");
        remove.textContent = "Delete";

        remove.onclick = function () {
            customers.splice(index, 1);
            saveCustomers();
            displayCustomers();
        };

        div.appendChild(details);
        div.appendChild(remove);

        list.appendChild(div);

    });
}

function saveCustomers() {
    localStorage.setItem(
        "customers",
        JSON.stringify(customers)
    );
}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let customer = {

        name: document.getElementById("name").value,
        mobile: document.getElementById("mobile").value,
        village: document.getElementById("village").value,
        address: document.getElementById("address").value,
        work: document.getElementById("work").value,
        location: document.getElementById("location").value

    };

    customers.push(customer);

    saveCustomers();

    displayCustomers();

    form.reset();

    alert("Customer Added Successfully!");

});

document.getElementById("search")
.addEventListener("input", function() {

    let value = this.value.toLowerCase();

    let filtered = customers.filter(customer =>
        customer.name.toLowerCase().includes(value) ||
        customer.mobile.includes(value)
    );

    displayCustomers(filtered);

});

displayCustomers();
