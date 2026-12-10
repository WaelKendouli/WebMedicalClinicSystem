var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const frm = document.getElementById("frmInfo");
const Message = document.getElementById("informUser");
const rootStyles = getComputedStyle(document.documentElement);
const valid = rootStyles.getPropertyValue('--valid').trim();
const error = rootStyles.getPropertyValue('--error').trim();
const ddlSepcialiaztions = document.getElementById("specializationId");
const spinner = document.getElementById("spinner");
const DoctorsGrid = document.getElementById("doc_grid");
const ddloptions = document.getElementById("search_options");
const resultLabel = document.getElementById("resultLabel");
const btnReset = document.getElementById("btnResetSearch");
import { SetCurrentDoctor } from "./CurrentDoctor.js";
const objDialog = {
    // --- The form & its buttons ---
    UpdateDialoge: document.getElementById("myDialog"),
    Form: document.getElementById("frmdiag"),
    BtnUpdate: document.getElementById("btnUpdate"),
    BtnCancel: document.getElementById("btnCancel"),
    Toast: document.getElementById("up_informUser"),
    // --- Personal Information ---
    FirstName: document.getElementById("up_firstName"),
    LastName: document.getElementById("up_lastName"),
    DateOfBirth: document.getElementById("up_dob"),
    Gender: document.getElementById("up_gender"),
    // --- Contact & Media ---
    Phone: document.getElementById("up_phone"),
    Email: document.getElementById("up_email"),
    Address: document.getElementById("up_address"),
    PhotoURL: document.getElementById("up_photoUrl"),
    // --- Professional Assignment ---
    SpecializationList: document.getElementById("up_specializationId")
};
const API_Base = "http://localhost:5202/api/Doctors";
let liDoctors = null;
function showToastDialog(message, visible) {
    if (visible === true) {
        objDialog.Toast.style.display = "flex";
        objDialog.Toast.style.color = "black";
        objDialog.Toast.textContent = message;
    }
    else {
        objDialog.Toast.style.display = "none";
    }
}
function showResultMessage(message) {
    resultLabel.textContent = message;
}
function setLoading(display) {
    if (display === true) {
        spinner.style.display = "flex";
    }
    else {
        spinner.style.display = "none";
    }
}
function SearchFilter(specializationID) {
    if (liDoctors === null || liDoctors === undefined) {
        return;
    }
    if (!Array.isArray(liDoctors))
        return;
    let fliterResult;
    if (specializationID) {
        fliterResult = liDoctors.filter(d => String(d.specializationID) === String(specializationID));
        showResultMessage(`List of doctors specialazed in  ${dicSpercialzationbyID[specializationID]}`);
        if (fliterResult.length === 0) {
            showResultMessage(`No doctors specialazed in  ${dicSpercialzationbyID[specializationID]}`);
            RenderDoctors(liDoctors);
            return;
        }
    }
    else {
        fliterResult = liDoctors;
    }
    RenderDoctors(fliterResult);
}
function FillDropDownList(dic, list) {
    if (dic === null || dic === undefined) {
        throw new Error("dicitionary is empty check your API response");
    }
    list.innerHTML = "";
    let first = document.createElement("option");
    first.value = "";
    first.disabled = true;
    first.selected = true;
    first.textContent = "-- Select a Specialization --";
    list.appendChild(first);
    for (const [name, id] of Object.entries(dic)) {
        const opt = document.createElement("option");
        opt.value = id;
        opt.textContent = name;
        list.appendChild(opt);
    }
}
function ShowInformation(text, status) {
    if (text.lenght === 0) {
        Message.style.display = "none";
        return;
    }
    Message.style.display = "flex";
    Message.textContent = text;
    if (status === true) {
        Message.style.backgroundColor = valid;
    }
    else {
        Message.style.backgroundColor = error;
    }
}
function RenderSpecialazation() {
    return __awaiter(this, void 0, void 0, function* () {
        const data = yield LoadSpecializations();
        FillDropDownList(data, ddlSepcialiaztions);
        FillDropDownList(data, ddloptions);
    });
}
let dicSpercialzationbyID;
function LoadSpecializations() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield fetch(`${API_Base}/GetSpecializations`, {
                method: "GET",
                headers: {
                    "Accept": "application/json"
                }
            });
            if (!res.ok) {
                ShowInformation(`HTTP ${res.status}`, false);
                return null;
            }
            const dic = yield res.json();
            dicSpercialzationbyID = Object.fromEntries(Object.entries(dic).map(([key, value]) => [value, key]));
            return dic;
        }
        catch (e) {
            ShowInformation(`error ${e.message}`, false);
        }
    });
}
function SelectDefaultNamePerGender(gender) {
    if (gender === "Male") {
        return "/Clinic-1.0.0/assets/img/person/Young doctor.jpg";
    }
    else {
        return "/Clinic-1.0.0/assets/img/person/Female doctor.jpg";
    }
}
let currentDoctorData; // userd for update
function CreateDoctorCard(data) {
    const card = document.createElement("div");
    card.dataset.id = data.doctorID;
    card.classList.add("MyDoctor-card");
    const img = document.createElement("img");
    img.alt = `${data.firstName} ${data.lastName}`;
    img.src = data.photoURL && data.photoURL.trim() !== ""
        ? data.photoURL
        : SelectDefaultNamePerGender(data.gender);
    img.onerror = () => { img.src = "/Clinic-1.0.0/assets/img/person/Young doctor.jpg"; };
    img.classList.add("Doctor-Img");
    img.loading = "lazy";
    card.appendChild(img);
    const fullName = document.createElement("h3");
    fullName.textContent = `Dr. ${data.firstName} ${data.lastName}`;
    card.appendChild(fullName);
    const specialazation = document.createElement("p");
    specialazation.textContent = `${data.specialization}`;
    card.appendChild(specialazation);
    const phone = document.createElement("p");
    phone.textContent = `Phone : ${data.phone}`;
    phone.classList.add("PhoneSec");
    card.appendChild(phone);
    const email = document.createElement("p");
    email.textContent = `Email : ${data.email}`;
    email.classList.add("EmailSec");
    card.appendChild(email);
    const btnUpdate = document.createElement("button");
    btnUpdate.textContent = "Update";
    const btnSeeAppointments = document.createElement("button");
    btnSeeAppointments.textContent = "Manage appointment";
    btnSeeAppointments.addEventListener("click", () => {
        SetCurrentDoctor(data);
        window.location.href = "appointment.html";
    });
    btnUpdate.addEventListener("click", () => __awaiter(this, void 0, void 0, function* () {
        currentDoctorData = data;
        objDialog.UpdateDialoge.showModal();
        const specs = yield LoadSpecializations();
        FillDropDownList(specs, objDialog.SpecializationList);
    }));
    card.appendChild(btnSeeAppointments);
    card.appendChild(btnUpdate);
    DoctorsGrid.appendChild(card);
}
function LoadDoctors() {
    return __awaiter(this, void 0, void 0, function* () {
        const data = yield GetAllDoctors();
        setLoading(false);
        RenderDoctors(data);
    });
}
function RenderDoctors(data) {
    DoctorsGrid.innerHTML = "";
    if (!Array.isArray(data))
        return;
    data.forEach(element => CreateDoctorCard(element));
}
function GetAllDoctors() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            setLoading(true);
            const res = yield fetch(`${API_Base}/GetAllDoctors`, {
                method: "GET",
                headers: {
                    "Accept": "application/json"
                }
            });
            if (!res.ok) {
                ShowInformation(`HTTP ${res.status}`, false);
                setLoading(false);
                return null;
            }
            const data = yield res.json();
            liDoctors = data;
            return data;
        }
        catch (e) {
            ShowInformation(`${e.message}`, false);
            return null;
        }
        finally {
            setLoading(false);
        }
    });
}
function PostNewDoctors(firstName, lastName, dateOfBirth, gender, phone, email, address, photoURL, specializationID) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield fetch(`${API_Base}/AddNewDoctor`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({ firstName, lastName, dateOfBirth,
                    gender, phone, email, address, photoURL,
                    specializationID
                })
            });
            const data = yield res.json();
            if (!res.ok) {
                ShowInformation(`HTTP ${res.status}`, false);
                return false;
            }
            return true;
        }
        catch (e) {
            ShowInformation(`error ${e.Message}`, false);
            return false;
        }
    });
}
function updateDoctor(doctorData) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield fetch(`${API_Base}/UpdateDoctor/${doctorData.doctorID}`, {
                method: "PUT",
                headers: {
                    'Content-Type': 'application/json',
                    "Accept": "application/json"
                },
                body: JSON.stringify(doctorData)
            });
            if (res.ok) {
                const message = yield res.text();
                console.log('Success:', message);
                showToastDialog(message, true);
                return true;
            }
        }
        catch (e) {
            console.log(e.message);
            return false;
        }
    });
}
document.addEventListener("DOMContentLoaded", RenderSpecialazation);
document.addEventListener("DOMContentLoaded", LoadDoctors);
frm.addEventListener("submit", (event) => __awaiter(void 0, void 0, void 0, function* () {
    event.preventDefault();
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const dateOfBirth = document.getElementById('dob').value;
    const gender = document.getElementById('gender').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    const photoURL = document.getElementById('photoUrl').value;
    const specializationID = document.getElementById('specializationId').value;
    Message.classList.remove("hidden");
    const res = yield PostNewDoctors(firstName, lastName, dateOfBirth, gender, phone, email, address, photoURL, specializationID);
    if (res) {
        ShowInformation(`Doctor ${firstName} ${lastName} was added successfully`, true);
        LoadDoctors();
    }
    else {
        ShowInformation(`Adding Doctor ${firstName} ${lastName} has failed`, false);
    }
    setTimeout(() => {
        Message.classList.add("hidden");
    }, 2000);
}));
ddloptions.addEventListener("change", (e) => {
    const selectedID = e.target.value;
    SearchFilter(selectedID);
});
btnReset.addEventListener("click", () => {
    RenderDoctors(liDoctors);
});
objDialog.BtnCancel.addEventListener("click", () => {
    objDialog.UpdateDialoge.close();
    LoadDoctors();
});
objDialog.BtnUpdate.addEventListener("click", (e) => __awaiter(void 0, void 0, void 0, function* () {
    e.preventDefault();
    if (currentDoctorData === null || currentDoctorData === undefined) {
        showToastDialog("currentDoctorData is null", true);
        return;
    }
    const NewInfos = {
        doctorID: Number(currentDoctorData.doctorID),
        firstName: objDialog.FirstName.value.trim(),
        lastName: objDialog.LastName.value.trim(),
        dateOfBirth: objDialog.DateOfBirth.value
            ? new Date(objDialog.DateOfBirth.value).toISOString()
            : null,
        phone: objDialog.Phone.value.trim(),
        email: objDialog.Email.value.trim(),
        address: objDialog.Address.value.trim(),
        gender: objDialog.Gender.value.trim(),
        photoURL: objDialog.PhotoURL.value.trim(),
        specializationID: Number(objDialog.SpecializationList.value || 0)
    };
    try {
        if (yield updateDoctor(NewInfos)) {
            showToastDialog("Updated succesfully", true);
            objDialog.UpdateDialoge.close();
            LoadDoctors();
        }
    }
    catch (e) {
        showToastDialog(`${e.message}`, true);
    }
}));
