var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { SetPatientInfos } from "./CurrentPatient.js";
const myDialog = document.getElementById("diagAdd");
const btnAdd = document.getElementById("btnAdd");
const btnCancel = document.getElementById("btnCancel");
const diagEdit = document.getElementById("diagEdit");
const spinner = document.getElementById("tableLoading");
const btnAddNewPatient = document.getElementById("btnAddNewPatient");
const diagQuest = document.getElementById("diagQuest");
const btnConfirm = document.getElementById("btnConfirm");
const btnCancelDeletion = document.getElementById("btnCancelDeletion");
const btnEditPatient = document.getElementById("btnEditPatient");
const btnSearch = document.getElementById("btnSearch");
const btnReset = document.getElementById("btnReset");
btnAdd.addEventListener("click", () => {
    myDialog.showModal();
});
btnCancel.addEventListener("click", () => {
    myDialog.close();
    diagEdit.close();
});
const btnEdit = document.querySelectorAll(".btnEdit");
btnEdit.forEach((btn) => {
    btn.addEventListener("click", () => {
        diagEdit.showModal();
    });
});
let currentPatientToEdit;
let currentPatientToDelete;
const BASE_API = "http://localhost:5202/api/Patient";
let liPatients; // list of patients for caching +
//  searching without depending on the server in some palces of code
function GetAllPatients() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            setLoading(true);
            const res = yield fetch(`${BASE_API}/GetAllPatients`, {
                method: "GET",
                headers: {
                    "Accept": "application/json"
                }
            });
            if (res.ok) {
                const data = yield res.json();
                liPatients = data;
                return data;
            }
            else {
                throw new Error("couldn't get the data from the server");
            }
        }
        catch (e) {
            console.log(e.message);
            return null;
        }
        finally {
            setLoading(false);
        }
    });
}
function renderPatientsTable(patients) {
    // 1. Find the placeholder by ID
    const placeholder = document.getElementById('table-placeholder');
    // 2. Clear any existing content inside the placeholder
    placeholder.textContent = '';
    // 3. Create the wrapper div
    const wrap = document.createElement('div');
    wrap.className = 'patients-table-wrap';
    // 4. Create the table
    const table = document.createElement('table');
    table.className = 'patients-table';
    // 5. Build the thead
    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    const headers = [
        'ID',
        'First Name',
        'Last Name',
        'Date of Birth',
        'Phone',
        'Email',
        'Address',
        'Gender',
        'Actions'
    ];
    headers.forEach(text => {
        const th = document.createElement('th');
        th.textContent = text;
        headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);
    // 6. Build the tbody
    const tbody = document.createElement('tbody');
    if (!patients || patients.length === 0) {
        const emptyRow = document.createElement('tr');
        const emptyCell = document.createElement('td');
        emptyCell.colSpan = 9;
        emptyCell.style.textAlign = 'center';
        emptyCell.textContent = 'No patients found';
        emptyRow.appendChild(emptyCell);
        tbody.appendChild(emptyRow);
    }
    else {
        patients.forEach(patient => {
            var _a, _b, _c, _d, _e, _f;
            const row = document.createElement('tr');
            // ID cell (strong tag)
            const idCell = document.createElement('td');
            const strong = document.createElement('strong');
            strong.textContent = `${String(patient.patientID).padStart(3, '0')}`;
            idCell.appendChild(strong);
            row.appendChild(idCell);
            // Date of birth (strip time part)
            const dob = patient.dateOfBirth
                ? patient.dateOfBirth.split('T')[0]
                : 'N/A';
            // Plain text cells
            const values = [
                (_a = patient.firstName) !== null && _a !== void 0 ? _a : '',
                (_b = patient.lastName) !== null && _b !== void 0 ? _b : '',
                dob,
                (_c = patient.phone) !== null && _c !== void 0 ? _c : '',
                (_d = patient.email) !== null && _d !== void 0 ? _d : '',
                (_e = patient.address) !== null && _e !== void 0 ? _e : 'N/A',
                (_f = patient.gender) !== null && _f !== void 0 ? _f : 'N/A'
            ];
            values.forEach(value => {
                const td = document.createElement('td');
                td.textContent = value;
                row.appendChild(td);
            });
            // Actions cell
            const actionsCell = document.createElement('td');
            actionsCell.classList.add("row-actions");
            const editBtn = document.createElement('button');
            editBtn.className = 'btnEdit';
            editBtn.textContent = 'Edit';
            editBtn.dataset.id = patient.patientID;
            editBtn.addEventListener("click", () => {
                diagEdit.showModal();
                currentPatientToEdit = patient;
                setEditPatientValues(currentPatientToEdit);
            });
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn-delete';
            deleteBtn.textContent = 'Delete';
            deleteBtn.dataset.id = patient.patientID;
            deleteBtn.addEventListener("click", () => {
                currentPatientToDelete = patient;
                diagQuest.showModal();
            });
            const btnSetAppointment = document.createElement('button');
            btnSetAppointment.classList.add("btn-appointement");
            btnSetAppointment.textContent = "Set Appointment";
            btnSetAppointment.addEventListener("click", () => {
                localStorage.setItem("currentPatient", JSON.stringify(patient));
                window.location.href = "setAppointment.html";
            });
            actionsCell.appendChild(editBtn);
            actionsCell.appendChild(deleteBtn);
            actionsCell.appendChild(btnSetAppointment);
            row.appendChild(actionsCell);
            tbody.appendChild(row);
        });
    }
    table.appendChild(tbody);
    wrap.appendChild(table);
    // 7. Append the built structure into the placeholder
    placeholder.appendChild(wrap);
}
function setLoading(display) {
    if (display === true) {
        spinner.style.display = "flex";
    }
    else {
        spinner.style.display = "none";
    }
}
function LoadAllPatients() {
    return __awaiter(this, void 0, void 0, function* () {
        const data = yield GetAllPatients();
        renderPatientsTable(data);
    });
}
function SelectFilterationOption() {
    const txtInput = document.getElementById("txtInput").value;
    const menu = document.getElementById("menu").value;
    const attributeMap = {
        ID: "patientID",
        FirstName: "firstName",
        LastName: "lastName",
        Address: "address",
        Email: "email",
        Phone: "phone"
    };
    const attributeName = attributeMap[menu];
    if (!attributeName)
        return;
    FilterPatinet(txtInput, attributeName, filterBy);
}
function filterBy(value, attributeName) {
    if (value === "" || value === null) {
        return liPatients;
    }
    if (value) {
        const filter = liPatients.filter(p => String(p[attributeName]) === String(value));
        return filter;
    }
    return liPatients;
}
function FilterPatinet(input, attributeName, filterationMethod) {
    if (attributeName.length === 0) {
        return;
    }
    if (liPatients === null || liPatients === undefined) {
        return;
    }
    if (!Array.isArray(liPatients)) {
        return;
    }
    let filtredTable;
    if (input) {
        filtredTable = filterationMethod(input, attributeName);
        if (filtredTable.length === 0) {
            renderPatientsTable(liPatients);
            return;
        }
    }
    renderPatientsTable(filtredTable);
}
// ==========================================
// ADD PATIENT - Get form values
// ==========================================
function getAddPatientValues() {
    return {
        FirstName: document.getElementById('addFirstName').value.trim(),
        LastName: document.getElementById('addLastName').value.trim(),
        DateOfBirth: document.getElementById('addDateOfBirth').value,
        Phone: document.getElementById('addPhone').value.trim(),
        Email: document.getElementById('addEmail').value.trim(),
        Gender: document.getElementById('addGender').value,
        Password: document.getElementById('addPassword').value,
        Address: document.getElementById('addAddress').value.trim()
    };
}
// ==========================================
// EDIT PATIENT - Get form values
// ==========================================
function getEditPatientValues() {
    return {
        patientID: currentPatientToEdit.patientID,
        FirstName: document.getElementById('edFirstName').value.trim(),
        LastName: document.getElementById('edLastName').value.trim(),
        DateOfBirth: document.getElementById('edDateOfBirth').value,
        Phone: document.getElementById('edPhone').value.trim(),
        Email: document.getElementById('edEmail').value.trim(),
        Gender: document.getElementById('edGender').value,
        Password: document.getElementById('edPassword').value,
        Address: document.getElementById('edAddress').value.trim()
    };
}
// ==========================================
// EDIT PATIENT - Populate form with values
// ==========================================
function setEditPatientValues(patient) {
    var _a, _b, _c, _d, _e, _f, _g;
    document.getElementById('edFirstName').value = (_a = patient.FirstName) !== null && _a !== void 0 ? _a : '';
    document.getElementById('edLastName').value = (_b = patient.LastName) !== null && _b !== void 0 ? _b : '';
    document.getElementById('edDateOfBirth').value = patient.DateOfBirth
        ? patient.DateOfBirth.split('T')[0] // handle ISO date from API
        : '';
    document.getElementById('edPhone').value = (_c = patient.Phone) !== null && _c !== void 0 ? _c : '';
    document.getElementById('edEmail').value = (_d = patient.Email) !== null && _d !== void 0 ? _d : '';
    document.getElementById('edGender').value = (_e = patient.Gender) !== null && _e !== void 0 ? _e : '';
    document.getElementById('edPassword').value = (_f = patient.Password) !== null && _f !== void 0 ? _f : '';
    document.getElementById('edAddress').value = (_g = patient.Address) !== null && _g !== void 0 ? _g : '';
}
// ==========================================
// ADD PATIENT - Clear form
// ==========================================
function clearAddPatientForm() {
    document.getElementById('addFirstName').value = '';
    document.getElementById('addLastName').value = '';
    document.getElementById('addDateOfBirth').value = '';
    document.getElementById('addPhone').value = '';
    document.getElementById('addEmail').value = '';
    document.getElementById('addGender').value = '';
    document.getElementById('addPassword').value = '';
    document.getElementById('addAddress').value = '';
}
function PostPatient(patient) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch(`${BASE_API}/AddNewPatient`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    FirstName: patient.FirstName,
                    LastName: patient.LastName,
                    DateOfBirth: patient.DateOfBirth,
                    Email: patient.Email,
                    Address: patient.Address,
                    Phone: patient.Phone,
                    Gender: patient.Gender,
                    Password: patient.Password
                })
            });
            if (!response.ok) {
                // Handle BadRequest response
                const errorText = yield response.text();
                throw new Error(errorText || 'Failed to add new patient');
            }
            const data = yield response.json();
            return true; // Returns the new patient ID
        }
        catch (error) {
            console.error('Error adding new patient:', error);
            throw error;
        }
    });
}
function deletePatient(patientID) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch(`${BASE_API}/DeletePatient/${patientID}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json'
                }
            });
            if (!response.ok) {
                // Handle 400 / 404 / other errors
                const errorText = yield response.text();
                throw new Error(errorText || `Failed to delete patient (${response.status})`);
            }
            const message = yield response.text(); // "Patient deleted successfully"
            return message;
        }
        catch (error) {
            console.error('Error deleting patient:', error);
            throw error;
        }
    });
}
// ==========================================
// UPDATE PATIENT
// ==========================================
function updatePatient(patient) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch(`${BASE_API}/UpdatePatient/${patient.patientID}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    patientID: patient.patientID,
                    firstName: patient.FirstName,
                    lastName: patient.LastName,
                    dateOfBirth: patient.DateOfBirth,
                    phone: patient.Phone,
                    email: patient.Email,
                    address: patient.Address,
                    gender: patient.Gender,
                    password: patient.Password
                })
            });
            if (!response.ok) {
                // Handles 400 BadRequest / 404 NotFound / other errors
                const errorText = yield response.text();
                console.log(errorText);
            }
            return true;
        }
        catch (error) {
            console.error('Error updating patient:', error);
            throw error;
        }
    });
}
function AddnewPatient() {
    return __awaiter(this, void 0, void 0, function* () {
        const NewPatient = getAddPatientValues();
        yield PostPatient(NewPatient);
        yield LoadAllPatients();
        myDialog.close();
        clearAddPatientForm();
    });
}
// generalized logic for refreshing patients data after a certain action
function RefreshListAfterAction(dialog, obj, ActionFunction) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield ActionFunction(obj);
            yield LoadAllPatients();
            dialog.close();
        }
        catch (e) {
            console.log(e.message);
        }
    });
}
btnCancelDeletion.addEventListener("click", () => {
    diagQuest.close();
});
document.addEventListener("DOMContentLoaded", LoadAllPatients);
btnAddNewPatient.addEventListener("click", () => {
    AddnewPatient();
});
btnConfirm.addEventListener("click", () => {
    RefreshListAfterAction(diagQuest, currentPatientToDelete.patientID, deletePatient);
});
btnEditPatient.addEventListener("click", () => {
    const EditedPatient = getEditPatientValues();
    RefreshListAfterAction(diagEdit, EditedPatient, updatePatient);
});
btnSearch.addEventListener("click", () => {
    SelectFilterationOption();
});
btnReset.addEventListener("click", () => {
    renderPatientsTable(liPatients);
});
