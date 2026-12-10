var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { extGetAllDoctors, extGetSpeciSpecializations } from "./DoctorsAPI.js";
import { GetPatientInfos } from "./CurrentPatient.js";
import { SetCurrentDoctor, GetCurrentDoctor } from "./CurrentDoctor.js";
import { Post, Get, Delete, Put, GetByAttribute } from "./CRUDhelper.js";
import { FillDropDownList } from "./UI_Helper.js";
const UI = {
    tableContainer: document.getElementById("tableContainer"),
    diagAddNew: document.getElementById("diagAddNew"),
    loadingSpin: document.getElementById("loadingSpin"),
    frmInfo: {
        form: document.getElementById("frmInfo"),
        appointmentStatusList: document.getElementById("appointmentStatusId"),
        btnSubmit: document.getElementById("btnSubmit"),
        btnCancelForm: document.getElementById("btnCancelForm")
    },
    AppointmentTableContainer: document.getElementById("App_Placeholder"),
    diagEdit: document.getElementById("diagEdit"),
    frmEditInfo: {
        form: document.getElementById("frmEditInfo"),
        // "Change doctor" select (note: shares id with the status select in your HTML — see warning below)
        doctorList: document.getElementById("EdDoctorsList"),
        // Status select
        appointmentStatusList: document.getElementById("EdAppointmentStatusId"),
        // Buttons
        btnSubmit: document.getElementById("edBtnSubmit"),
        btnCancelForm: document.getElementById("edBtnCancelForm")
    },
    Confirm: {
        diagConfirm: document.getElementById("diagConfirm"),
        btnYes: document.getElementById("btnYes"),
        btnNo: document.getElementById("btnNo")
    }
};
let liAppointment; // appointment list for caching locally
let SelectedAppointment;
function setLoading(display) {
    if (display === false) {
        UI.loadingSpin.style.display = "none";
    }
    else {
        UI.loadingSpin.style.display = "flex";
    }
}
/**
 * Renders the doctors list into the .doctors-table tbody.
 * Uses only document.createElement + appendChild (no innerHTML).
 * @param {Array} doctors - Array of doctor objects from the API/JSON.
 */
function renderDoctorsTable(doctors) {
    // --- Wrap ---
    UI.tableContainer.innerHTML = "";
    // --- Table ---
    const table = document.createElement('table');
    table.className = 'doctors-table';
    // --- Thead ---
    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    const headers = ['ID', 'Name', 'Specialty', 'Gender', 'Email', 'Actions'];
    headers.forEach((label) => {
        const th = document.createElement('th');
        th.textContent = label;
        headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);
    // --- Tbody ---
    const tbody = document.createElement('tbody');
    if (!Array.isArray(doctors) || doctors.length === 0) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = headers.length;
        td.textContent = 'No doctors found.';
        td.style.textAlign = 'center';
        td.style.padding = '2rem';
        td.style.color = '#64748b';
        tr.appendChild(td);
        tbody.appendChild(tr);
    }
    else {
        doctors.forEach((doc) => {
            const tr = document.createElement('tr');
            tr.dataset.doctorId = doc.doctorID;
            // ID
            const tdId = document.createElement('td');
            const strongId = document.createElement('strong');
            strongId.textContent = `#D-${String(doc.doctorID).padStart(4, '0')}`;
            tdId.appendChild(strongId);
            tr.appendChild(tdId);
            // Name
            const tdName = document.createElement('td');
            tdName.textContent =
                `Dr. ${doc.firstName || ''} ${doc.lastName || ''}`.trim();
            tr.appendChild(tdName);
            // Specialty
            const tdSpecialty = document.createElement('td');
            tdSpecialty.textContent = doc.specialization || 'N/A';
            tr.appendChild(tdSpecialty);
            // Gender
            const tdGender = document.createElement('td');
            tdGender.textContent = doc.gender || 'N/A';
            tr.appendChild(tdGender);
            // Email
            const tdEmail = document.createElement('td');
            tdEmail.textContent = doc.email || 'N/A';
            tr.appendChild(tdEmail);
            // Actions
            const tdActions = document.createElement('td');
            const btn = document.createElement('button');
            btn.className = 'btn-edit';
            btn.textContent = 'choose doctor';
            btn.dataset.doctorId = doc.doctorID;
            btn.addEventListener("click", () => {
                SetCurrentDoctor(doc);
                UI.diagAddNew.showModal();
            });
            tdActions.appendChild(btn);
            tr.appendChild(tdActions);
            tbody.appendChild(tr);
        });
    }
    table.appendChild(tbody);
    UI.tableContainer.appendChild(table);
}
/**
 * Placeholder handler when a doctor is chosen.
 * Replace with your actual logic (open modal, fill form, etc.).
 */
function AddNewAppointment() {
    return __awaiter(this, void 0, void 0, function* () {
        const NewAppointment = {
            date: document.getElementById("date").value,
            time: document.getElementById("time").value,
            doctorID: Number(GetCurrentDoctor().doctorID),
            patientID: Number(GetPatientInfos().patientID),
            appointmentStatusID: Number(document.getElementById("appointmentStatusId").value)
        };
        try {
            if ((yield Post(NewAppointment, "Appointment", "AddNewAppointment")) === true) {
                UI.diagAddNew.close();
                console.log("Appointment added succesfully");
            }
            else {
                console.log("Adding Appointment failed");
            }
        }
        catch (error) {
            console.log(error.message);
        }
    });
}
function onChooseDoctor(doctor) {
    console.log('Chosen doctor:', doctor);
}
function renderAppointmentsTable(appointments) {
    UI.AppointmentTableContainer.classList.add('cus-table-wrap');
    // --- Table ---
    const table = document.createElement('table');
    table.className = 'cus-table';
    // --- Thead ---
    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    const headers = ['AppointmentID', 'Patient Name', 'Doctor Name', 'Field', 'Status', 'Date', 'Time', 'Actions'];
    headers.forEach((label) => {
        const th = document.createElement('th');
        th.textContent = label;
        headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);
    // --- Tbody ---
    const tbody = document.createElement('tbody');
    if (!Array.isArray(appointments) || appointments.length === 0) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = headers.length;
        td.textContent = 'No appointments found.';
        td.style.textAlign = 'center';
        td.style.padding = '2rem';
        td.style.color = '#64748b';
        tr.appendChild(td);
        tbody.appendChild(tr);
    }
    else {
        appointments.forEach((appt) => {
            const tr = document.createElement('tr');
            tr.dataset.appointmentId = appt.appointmentID;
            // Appointment ID
            const tdId = document.createElement('td');
            const strongId = document.createElement('strong');
            strongId.textContent = `#A-${String(appt.appointmentID).padStart(4, '0')}`;
            tdId.appendChild(strongId);
            tr.appendChild(tdId);
            // Patient Name (FullName)
            const tdPatient = document.createElement('td');
            tdPatient.textContent = appt.fullName || 'N/A';
            tr.appendChild(tdPatient);
            // Doctor Name
            const tdDoctor = document.createElement('td');
            tdDoctor.textContent = appt.doctorName || 'N/A';
            tr.appendChild(tdDoctor);
            // Field
            const tdField = document.createElement('td');
            tdField.textContent = appt.field || 'N/A';
            tr.appendChild(tdField);
            // Status
            const tdStatus = document.createElement('td');
            tdStatus.textContent = appt.appointmentStatus || 'N/A';
            tr.appendChild(tdStatus);
            // Date
            const tdDate = document.createElement('td');
            tdDate.textContent = appt.date
                ? new Date(appt.date).toLocaleDateString()
                : 'N/A';
            tr.appendChild(tdDate);
            // Time
            const tdTime = document.createElement('td');
            tdTime.textContent = appt.time;
            tr.appendChild(tdTime);
            // Actions
            const tdActions = document.createElement('td');
            tdActions.classList.add("row-actions");
            const btn = document.createElement('button');
            btn.dataset.id = "btnEditAppointment";
            btn.textContent = 'Edit Appointment';
            btn.addEventListener('click', () => {
                UI.diagEdit.showModal();
                SelectedAppointment = appt;
            });
            const btnCancel = document.createElement("button");
            btnCancel.dataset.id = "btnCancel";
            btnCancel.textContent = "Cancel";
            btnCancel.style.background = "hsla(5, 100%, 50%, 0.67)";
            btnCancel.addEventListener("click", () => {
                UI.Confirm.diagConfirm.showModal();
                SelectedAppointment = appt;
            });
            tdActions.appendChild(btn);
            tdActions.appendChild(btnCancel);
            tr.appendChild(tdActions);
            tbody.appendChild(tr);
        });
    }
    table.appendChild(tbody);
    // --- Mount ---
    UI.AppointmentTableContainer.innerHTML = '';
    UI.AppointmentTableContainer.appendChild(table);
}
function DispalyAppointmentsForPatient() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const Appointments = yield GetByAttribute("Appointment", "GetAppointmentList", GetPatientInfos().patientID);
            liAppointment = Appointments;
            if (Appointments.length > 0) {
                renderAppointmentsTable(Appointments);
            }
            else {
                console.log("no appointnents were found");
            }
        }
        catch (e) {
            throw new Error(e.message);
        }
    });
}
function LoadDoctorsDropDownList() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const data = yield Get("Doctors", "GetDoctorsListForOptions");
            yield FillDropDownList(data, UI.frmEditInfo.doctorList);
        }
        catch (e) {
            throw new Error(e.message);
        }
    });
}
function DispalyDoctorsData() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            setLoading(true);
            const data = yield extGetAllDoctors();
            yield renderDoctorsTable(data);
            setLoading(false);
        }
        catch (e) {
            console.log(e.message);
            setLoading(false);
        }
        finally {
            setLoading(false);
        }
    });
}
function CancelAppointment() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            if (SelectedAppointment === null || SelectedAppointment === undefined) {
                throw new Error("Selected appointment is null or undfiend");
            }
            if ((yield Put(SelectedAppointment.appointmentID, SelectedAppointment, "Appointment", "CancelAppointment")) === true) {
                DispalyAppointmentsForPatient();
            }
            else {
                console.log("Canceling appointment failed");
            }
        }
        catch (error) {
            console.log(error.message);
        }
    });
}
function UpdateAppointment() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            if (SelectedAppointment === null || SelectedAppointment === undefined) {
                throw new Error("the selected appointment was null / undefined");
            }
            const NewData = {
                appointmentID: SelectedAppointment.appointmentID,
                date: document.getElementById("eddate").value,
                time: document.getElementById("edtime").value,
                doctorID: document.getElementById("EdDoctorsList").value,
                patientID: GetPatientInfos().patientID,
                appointmentStatusID: document.getElementById("EdAppointmentStatusId").value,
            };
            if ((yield Put(NewData.appointmentID, NewData, "Appointment", "UpdateAppointment")) === true) {
                yield DispalyAppointmentsForPatient();
                yield UI.diagEdit.close();
                return;
            }
            console.log("failed to update the Appointement");
        }
        catch (e) {
            throw new Error(e.message);
        }
    });
}
document.addEventListener("DOMContentLoaded", DispalyDoctorsData);
document.addEventListener("DOMContentLoaded", GetPatientInfos);
document.addEventListener("DOMContentLoaded", DispalyAppointmentsForPatient);
document.addEventListener("DOMContentLoaded", LoadDoctorsDropDownList);
UI.frmInfo.btnCancelForm.addEventListener("click", () => {
    UI.diagAddNew.close();
});
UI.frmEditInfo.btnCancelForm.addEventListener("click", () => {
    UI.diagEdit.close();
});
UI.frmEditInfo.btnSubmit.addEventListener("click", () => __awaiter(void 0, void 0, void 0, function* () {
    yield UpdateAppointment();
}));
UI.frmInfo.btnSubmit.addEventListener("click", () => __awaiter(void 0, void 0, void 0, function* () {
    yield AddNewAppointment();
    yield DispalyAppointmentsForPatient();
}));
UI.Confirm.btnNo.addEventListener("click", () => {
    UI.Confirm.diagConfirm.close();
});
UI.Confirm.btnYes.addEventListener("click", () => __awaiter(void 0, void 0, void 0, function* () {
    yield CancelAppointment();
    yield UI.Confirm.diagConfirm.close();
}));
