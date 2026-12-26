
/* =====================================
   MEDICARE HOSPITAL MANAGEMENT SYSTEM
   JAVASCRIPT
===================================== */

// Load saved data
let patients = JSON.parse(localStorage.getItem("patients")) || [];
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
let bills = JSON.parse(localStorage.getItem("bills")) || [];


/* =====================================
   SAVE DATA
===================================== */

function saveData() {
    localStorage.setItem("patients", JSON.stringify(patients));
    localStorage.setItem("appointments", JSON.stringify(appointments));
    localStorage.setItem("bills", JSON.stringify(bills));
}


/* =====================================
   PAGE NAVIGATION
===================================== */

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active-page");
    });

    document.querySelectorAll(".sidebar ul li").forEach(item => {
        item.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active-page");
    }

    const menuItems = document.querySelectorAll(".sidebar ul li");

    menuItems.forEach(item => {
        if (item.getAttribute("onclick") === `showPage('${pageId}')`) {
            item.classList.add("active");
        }
    });

    if (pageId === "patients") {
        displayPatients();
    }

    if (pageId === "appointments") {
        displayAppointments();
    }
}


/* =====================================
   PATIENT MANAGEMENT
===================================== */

// Register patient

document.getElementById("patientForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("pname").value.trim();
    const age = Number(document.getElementById("page").value);
    const gender = document.getElementById("pgender").value;
    const phone = document.getElementById("phone").value.trim();
    const disease = document.getElementById("disease").value.trim();

    if (!name || !gender || !phone || !disease || !Number.isInteger(age) || age < 0) {
        alert("Please enter valid patient information!");
        return;
    }

    const patient = {
        id: Date.now(),
        name: name,
        age: age,
        gender: gender,
        phone: phone,
        disease: disease
    };

    patients.push(patient);

    saveData();

    displayPatients();
    updateDashboard();

    this.reset();

    alert("Patient registered successfully!");
});


// Display patients

function displayPatients() {

    const table = document.getElementById("patientTable");

    table.innerHTML = "";

    patients.forEach(patient => {

        const row = document.createElement("tr");

        [
            patient.name,
            patient.age,
            patient.gender,
            patient.phone,
            patient.disease
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.style.background = "#e74c3c";

        deleteButton.addEventListener("click", function() {
            deletePatient(patient.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);

    });

}


// Delete patient

function deletePatient(id) {

    if (confirm("Are you sure you want to delete this patient?")) {

        patients = patients.filter(patient => patient.id !== id);

        saveData();

        displayPatients();
        updateDashboard();

        alert("Patient deleted successfully!");

    }
}


// Search patients

function searchPatients() {

    const search = document.getElementById("patientSearch")
        .value.toLowerCase();

    const rows = document.querySelectorAll("#patientTable tr");

    rows.forEach(row => {

        const text = row.textContent.toLowerCase();

        row.style.display = text.includes(search) ? "" : "none";

    });
}


/* =====================================
   APPOINTMENT MANAGEMENT
===================================== */

// Book appointment

document.getElementById("appointmentForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("aname").value.trim();
    const doctor = document.getElementById("adoctor").value;
    const date = document.getElementById("adate").value;
    const time = document.getElementById("atime").value;

    if (!name || !doctor || !date || !time) {
        alert("Please fill all appointment fields!");
        return;
    }

    if (date < new Date().toLocaleDateString("en-CA")) {
        alert("Please select a valid future date!");
        return;
    }

    const appointment = {
        id: Date.now(),
        name: name,
        doctor: doctor,
        date: date,
        time: time,
        status: "Pending"
    };

    appointments.push(appointment);

    saveData();

    displayAppointments();

    this.reset();

    alert("Appointment booked successfully!");

});


// Display appointments

function displayAppointments() {

    const table = document.getElementById("appointmentTable");

    table.innerHTML = "";

    appointments.forEach(appointment => {

        const row = document.createElement("tr");

        const values = [
            appointment.name,
            appointment.doctor,
            appointment.date,
            appointment.time,
            appointment.status
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const approveButton = document.createElement("button");

        approveButton.textContent = "Approve";
        approveButton.style.background = "#20a879";
        approveButton.style.marginRight = "5px";

        approveButton.addEventListener("click", function() {
            updateAppointment(appointment.id, "Approved");
        });

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.style.background = "#e74c3c";

        deleteButton.addEventListener("click", function() {
            deleteAppointment(appointment.id);
        });

        actionCell.appendChild(approveButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        table.appendChild(row);

    });

}


// Approve appointment

function updateAppointment(id, status) {

    appointments = appointments.map(appointment => {

        if (appointment.id === id) {
            return { ...appointment, status: status };
        }

        return appointment;

    });

    saveData();

    displayAppointments();

    alert("Appointment status updated!");

}


// Delete appointment

function deleteAppointment(id) {

    if (confirm("Delete this appointment?")) {

        appointments = appointments.filter(
            appointment => appointment.id !== id
        );

        saveData();

        displayAppointments();

    }
}


/* =====================================
   BILLING MANAGEMENT
===================================== */

// Generate bill

document.getElementById("billingForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("billPatient").value.trim();

    const amount = Number(document.getElementById("billAmount").value);

    if (!name || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid billing information!");
        return;
    }

    const bill = {
        id: Date.now(),
        patient: name,
        amount: amount,
        date: new Date().toLocaleDateString()
    };

    bills.push(bill);

    saveData();

    const result = document.getElementById("billResult");

    result.textContent =
        `Bill Generated! Patient: ${name} | Amount: Rs. ${amount}`;

    this.reset();

    alert("Bill generated successfully!");

});


/* =====================================
   DASHBOARD STATISTICS
===================================== */

function updateDashboard() {

    const patientCount = document.getElementById("patientCount");

    if (patientCount) {

        patientCount.textContent = patients.length;

    }

}


/* =====================================
   INITIALIZE WEBSITE
===================================== */

document.addEventListener("DOMContentLoaded", function() {

    displayPatients();

    displayAppointments();

    updateDashboard();

    showPage("dashboard");

    console.log("MediCare Hospital System Loaded Successfully!");

});
