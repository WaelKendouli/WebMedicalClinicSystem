var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import * as obj_crud from '../../ClinicLogicLayer/CRUDhelper.js';
import * as objCurrentDoctor from '../../ClinicLogicLayer/CurrentObject.js';
import * as objActions from '../../ClinicLogicLayer/h_CommonActionsModule.js';
const Doctor = objCurrentDoctor.GetCurrent("current_loggedIn_User");
const medicationsLayout = document.getElementById("medicationsLayout");
const Diag = document.getElementById("diagView");
if (!Diag) {
    throw new Error('Missing "#medicationsLayout" element');
}
if (!medicationsLayout) {
    throw new Error('Missing "#medicationsLayout" element');
}
function openModal(modalId) {
    var _a;
    const modalEl = document.getElementById(modalId);
    if (!modalEl) {
        throw new Error('Missing dialog element');
    }
    const ModalClass = (_a = window.bootstrap) === null || _a === void 0 ? void 0 : _a.Modal;
    if (!ModalClass) {
        throw new Error('Bootstrap Modal is not loaded');
    }
    const modal = ModalClass.getOrCreateInstance(modalEl);
    modal.show();
}
function renderPrescriptionDetails(details) {
    renderGeneralInfoCard(details.personalData, medicationsLayout);
    details.liMedications.forEach(med => {
        renderMedicationCard(med);
    });
}
function createInfoRow(label, value, valueId) {
    const row = document.createElement('div');
    row.className = 'd-flex flex-row flex-wrap gap-2';
    const labelEl = document.createElement('div');
    labelEl.className = 'card-text';
    labelEl.textContent = label;
    const valueEl = document.createElement('div');
    valueEl.id = valueId;
    valueEl.className = 'card-text text-muted';
    valueEl.textContent = value || '—';
    row.append(labelEl, valueEl);
    return row;
}
function padTwoDigits(value) {
    return value < 10 ? `0${value}` : `${value}`;
}
function formatIssueDate(isoDate) {
    if (!isoDate)
        return '—';
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime()))
        return isoDate;
    const year = date.getFullYear();
    const month = padTwoDigits(date.getMonth() + 1);
    const day = padTwoDigits(date.getDate());
    return `${year}/${month}/${day}`;
}
export function renderGeneralInfoCard(info, container) {
    const card = document.createElement('div');
    card.className = 'card my-4 text-center';
    card.dataset.prescriptionId = String(info.prescriptionID);
    const title = document.createElement('h4');
    title.className = 'card-title';
    title.textContent = 'Generale Informations';
    const body = document.createElement('div');
    body.className = 'card-body';
    const row = document.createElement('div');
    row.className = 'row';
    // Left column (vitals & issue date)
    const leftCol = document.createElement('div');
    leftCol.className = 'col-12 col-lg-6';
    leftCol.append(createInfoRow('Issue Date :', formatIssueDate(info.issueDate), 'giIssueDate'), createInfoRow('Height :', info.height ? `${info.height} cm` : '—', 'giHeight'), createInfoRow('Blood pressure :', info.bloodPressure, 'giBlood'), createInfoRow('Temperature :', info.temperature, 'giTempreture'), createInfoRow('Plus :', info.pulse, 'giPlus'));
    // Right column (doctor & patient)
    const rightCol = document.createElement('div');
    rightCol.className = 'col-12 col-lg-6';
    rightCol.append(createInfoRow('Doctor :', info.doctorName, 'giDoctorName'), createInfoRow('Patient :', info.patientName, 'giPatient'));
    row.append(leftCol, rightCol);
    body.appendChild(row);
    card.append(title, body);
    container === null || container === void 0 ? void 0 : container.appendChild(card);
    return card;
}
function renderMedicationCard(med) {
    var _a, _b, _c;
    const layout = medicationsLayout;
    if (!layout) {
        throw new Error('Missing "#medicationsLayout" element');
    }
    const card = document.createElement('div');
    card.className = 'card my-4 text-center';
    card.dataset.medicationId = String(med.id);
    const title = document.createElement('h4');
    title.className = 'card-title my-2';
    title.textContent = med.medicationName || 'Medication Name';
    const subtitle = document.createElement('h6');
    subtitle.className = 'card-subtitle text-muted my-2';
    subtitle.textContent = med.categoryName || 'Medication Category';
    const body = document.createElement('div');
    body.className = 'card-body';
    const outerFlex = document.createElement('div');
    outerFlex.className = 'd-flex flex-column flex-wrap gy-4';
    // --- Dates row ---
    const datesRow = document.createElement('div');
    datesRow.className = 'd-md-block d-lg-inline gap-5 my-3';
    const startLabel = document.createElement('span');
    startLabel.className = 'card-text fw-bold';
    startLabel.textContent = 'Start Date :';
    const startValue = document.createElement('span');
    startValue.className = 'card-text px-4 text-muted';
    startValue.textContent = med.startDate || '—';
    const endLabel = document.createElement('span');
    endLabel.className = 'card-text fw-bold';
    endLabel.textContent = 'End Date :';
    const endValue = document.createElement('span');
    endValue.className = 'card-text px-4 text-muted';
    endValue.textContent = med.endDate || '—';
    datesRow.append(startLabel, startValue, endLabel, endValue);
    // --- Dosage / Frequency / Strength row ---
    const midRow = document.createElement('div');
    midRow.className = 'd-flex flex-row my-4 justify-content-between align-content-center flex-wrap';
    const dosageBlock = document.createElement('div');
    dosageBlock.className = 'd-inline g-2';
    const dosageLabel = document.createElement('span');
    dosageLabel.className = 'card-text fw-bold';
    dosageLabel.textContent = 'Dosage :';
    const dosageValue = document.createElement('span');
    dosageValue.className = 'card-text px-4 text-muted';
    dosageValue.textContent = (_a = med.dosage) !== null && _a !== void 0 ? _a : '—';
    dosageBlock.append(dosageLabel, dosageValue);
    const freqBlock = document.createElement('div');
    freqBlock.className = 'd-inline g-2';
    const freqLabel = document.createElement('span');
    freqLabel.className = 'card-text fw-bold';
    freqLabel.textContent = 'Frequency :';
    const freqValue = document.createElement('span');
    freqValue.className = 'card-text px-4 text-muted';
    freqValue.textContent = (_b = med.frequancy) !== null && _b !== void 0 ? _b : '—';
    freqBlock.append(freqLabel, freqValue);
    const strengthBlock = document.createElement('div');
    strengthBlock.className = 'd-inline gx-4';
    const strengthLabel = document.createElement('span');
    strengthLabel.className = 'card-text fw-bold';
    strengthLabel.textContent = 'Strength :';
    const strengthValue = document.createElement('span');
    strengthValue.className = 'card-text px-4 text-muted';
    strengthValue.textContent = (_c = med.strength) !== null && _c !== void 0 ? _c : '—';
    strengthBlock.append(strengthLabel, strengthValue);
    midRow.append(dosageBlock, freqBlock, strengthBlock);
    // --- Form row ---
    const formRow = document.createElement('div');
    formRow.className = 'd-inline gx-4';
    const formLabel = document.createElement('span');
    formLabel.className = 'card-text fw-bold';
    formLabel.textContent = 'Medication Form :';
    const formValue = document.createElement('span');
    formValue.className = 'card-text px-4 text-muted';
    formValue.textContent = med.formName || '—';
    formRow.append(formLabel, formValue);
    outerFlex.append(datesRow, midRow, formRow);
    body.appendChild(outerFlex);
    card.append(title, subtitle, body);
    layout.appendChild(card);
}
/**
 * Renders a list of prescription cards into the #prescriptionLayout container.
 * @param {Array} prescriptions - Array of prescription objects.
 */
export function renderPrescriptions(prescriptions) {
    // 1. Find the container
    const layoutContainer = document.getElementById("prescriptionLayout");
    if (!layoutContainer) {
        console.error("Element with ID 'prescriptionLayout' not found.");
        return;
    }
    // Clear existing content (good practice before re-rendering)
    layoutContainer.innerHTML = "";
    // 2. The SVGs (kept as strings, we will parse them safely below)
    const fileIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" class="icon" style="width: 200px;height: auto;vertical-align: middle;fill: currentColor;overflow: hidden;" version="1.1" viewBox="0 0 1024 1024"><path d="M384 204.8v25.6a51.2 51.2 0 0 0 51.2 51.2h153.6a51.2 51.2 0 0 0 51.2-51.2v-25.6h38.4c70.6944 0 128 57.3056 128 128v435.2c0 70.6944-57.3056 128-128 128H345.6c-70.6944 0-128-57.3056-128-128V332.8c0-70.6944 57.3056-128 128-128h38.4z" fill="#D3D3D3" /><path d="M346.4192 166.4H320q-58.3168 0-99.5584 41.2416Q179.2 248.8832 179.2 307.2v486.4q0 58.3168 41.2416 99.5584Q261.6832 934.4 320 934.4h384q58.3168 0 99.5584-41.2416Q844.8 851.9168 844.8 793.6V307.2q0-58.3168-41.2416-99.5584Q762.3168 166.4 704 166.4h-26.4192q-3.8272-28.9536-25.4208-50.56Q625.92 89.6 588.8 89.6H435.2q-37.12 0-63.36 26.24-21.5936 21.6064-25.4208 50.56z m0 76.8q3.8272 28.9536 25.4208 50.56Q398.08 320 435.2 320h153.6q37.12 0 63.36-26.24 21.5936-21.6064 25.4208-50.56H704q26.5088 0 45.2608 18.7392Q768 280.704 768 307.2v486.4q0 26.5088-18.7392 45.2608Q730.496 857.6 704 857.6H320q-26.5088 0-45.2608-18.7392Q256 820.096 256 793.6V307.2q0-26.5088 18.7392-45.2608Q293.504 243.2 320 243.2h26.4192zM422.4 230.4v-51.2q0-5.2992 3.7504-9.0496T435.2 166.4h153.6q5.2992 0 9.0496 3.7504T601.6 179.2v51.2q0 5.2992-3.7504 9.0496T588.8 243.2H435.2q-5.2992 0-9.0496-3.7504T422.4 230.4z m-25.6 320h128a38.4 38.4 0 0 0 0-76.8H396.8a38.4 38.4 0 1 0 0 76.8z m0 153.6h230.4a38.4 38.4 0 0 0 0-76.8H396.8a38.4 38.4 0 1 0 0 76.8z" fill="#1F1F21" /></svg>`;
    const downloadIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" class="icon" style="width: 1em;height: 1em;vertical-align: middle;fill: white;" version="1.1" viewBox="0 0 1024 1024"><path d="M224 896a32 32 0 0 1 32-32h512a32 32 0 0 1 0 64H256a32 32 0 0 1-32-32z m256-192a32 32 0 1 0 64 0 32 32 0 0 0-64 0z m0-288a32 32 0 1 0 64 0 32 32 0 0 0-64 0z m0-96a32 32 0 1 0 64 0 32 32 0 0 0-64 0z m0-96a32 32 0 1 0 64 0 32 32 0 0 0-64 0z m-192 192a32 32 0 1 0 64 0 32 32 0 0 0-64 0z m384 0a32 32 0 1 0 64 0 32 32 0 0 0-64 0z m-256 192a32 32 0 0 0 32 32h128a32 32 0 0 0 0-64h-128a32 32 0 0 0-32 32z m-64-96a32 32 0 0 0 32 32h256a32 32 0 0 0 0-64h-256a32 32 0 0 0-32 32z m128-384a32 32 0 1 0 64 0 32 32 0 0 0-64 0zM160 608a32 32 0 1 1 64 0 32 32 0 0 1-64 0z m640 0a32 32 0 1 1 64 0 32 32 0 0 1-64 0zM160 704a32 32 0 1 1 64 0 32 32 0 0 1-64 0z m640 0a32 32 0 1 1 64 0 32 32 0 0 1-64 0zM160 800a32 32 0 1 1 64 0 32 32 0 0 1-64 0z m640 0a32 32 0 1 1 64 0 32 32 0 0 1-64 0z" /></svg>`;
    const viewIconSvg = `<svg fill="#ffffff" height="1rem" width="1rem" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 42 42" enable-background="new 0 0 42 42" xml:space="preserve"><path d="M15.3,20.1c0,3.1,2.6,5.7,5.7,5.7s5.7-2.6,5.7-5.7s-2.6-5.7-5.7-5.7S15.3,17,15.3,20.1z M23.4,32.4 C30.1,30.9,40.5,22,40.5,22s-7.7-12-18-13.3c-0.6-0.1-2.6-0.1-3-0.1c-10,1-18,13.7-18,13.7s8.7,8.6,17,9.9 C19.4,32.6,22.4,32.6,23.4,32.4z M11.1,20.7c0-5.2,4.4-9.4,9.9-9.4s9.9,4.2,9.9,9.4S26.5,30,21,30S11.1,25.8,11.1,20.7z"/></svg>`;
    // Helper to convert SVG string to actual SVG DOM element
    const parseSvg = (svgString) => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(svgString, "image/svg+xml");
        return doc.documentElement;
    };
    // 3. Create the main row container
    const rowDiv = document.createElement("div");
    rowDiv.className = "row gy-2";
    // 4. Loop through prescriptions and create elements
    prescriptions.forEach(prescription => {
        // Safe Date Formatting
        let formattedDate = "No Date";
        if (prescription.issueDate) {
            const dateObj = new Date(prescription.issueDate);
            if (!isNaN(dateObj.getTime())) {
                formattedDate = dateObj.toISOString().split('T')[0];
            }
        }
        // --- BUILD THE CARD STRUCTURE ---
        // col-12 col-lg-4
        const colDiv = document.createElement("div");
        colDiv.className = "col-12 col-lg-4";
        // card
        const cardDiv = document.createElement("div");
        cardDiv.className = "card";
        // card-body
        const cardBodyDiv = document.createElement("div");
        cardBodyDiv.className = "card-body";
        // Main flex container
        const flexContainer = document.createElement("div");
        flexContainer.className = "d-flex mb-3 flex-column justify-content-center align-items-center";
        // Append File SVG
        flexContainer.appendChild(parseSvg(fileIconSvg));
        // --- Patient Info Row ---
        const infoRow = document.createElement("div");
        infoRow.className = "d-flex mb-3 justify-content-between align-content-center gap-4";
        const nameSpan = document.createElement("span");
        nameSpan.className = "text-black fw-bold";
        nameSpan.textContent = prescription.patientName || 'Unknown';
        const dateSpan = document.createElement("span");
        dateSpan.className = "text-muted fw-bold";
        dateSpan.textContent = formattedDate;
        infoRow.appendChild(nameSpan);
        infoRow.appendChild(dateSpan);
        flexContainer.appendChild(infoRow);
        // --- Buttons Row ---
        const buttonsRow = document.createElement("div");
        buttonsRow.className = "d-flex mb-3 justify-content-between align-content-center gap-4";
        // Download Button
        const downloadBtn = document.createElement("button");
        downloadBtn.className = "btn btn-primary text-light d-inline gap-1";
        downloadBtn.onclick = () => handleDownload(prescription.prescriptionID); // Attach event directly
        downloadBtn.appendChild(parseSvg(downloadIconSvg));
        const downloadText = document.createElement("span");
        downloadText.textContent = "Download";
        downloadBtn.appendChild(downloadText);
        // View Button
        const viewBtn = document.createElement("button");
        viewBtn.className = "btn btn-secondary d-inline gap-1";
        viewBtn.onclick = () => handleView(prescription.prescriptionID); // Attach event directly
        viewBtn.appendChild(parseSvg(viewIconSvg));
        const viewText = document.createElement("span");
        viewText.textContent = "View";
        viewBtn.appendChild(viewText);
        buttonsRow.appendChild(downloadBtn);
        buttonsRow.appendChild(viewBtn);
        flexContainer.appendChild(buttonsRow);
        // --- Assemble the hierarchy ---
        cardBodyDiv.appendChild(flexContainer);
        cardDiv.appendChild(cardBodyDiv);
        colDiv.appendChild(cardDiv);
        rowDiv.appendChild(colDiv);
    });
    // 5. Inject the fully built row into the container
    layoutContainer.appendChild(rowDiv);
}
export function GetAllPrescriptionsForDoctor(DoctorID, RenderingFunction) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const ListOfPrescriptions = yield obj_crud.GetByAttribute("Prescription", "GetListOfPrescriptions", DoctorID);
            if (ListOfPrescriptions === null) {
                throw new Error("Error happend due to server respond");
            }
            yield RenderingFunction(ListOfPrescriptions);
        }
        catch (error) {
            if (error) {
                console.error(error);
            }
        }
    });
}
export function LoadPrescriptionDetail(PrescriptionID, RenderingFunction) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const data = yield obj_crud.GetByAttribute("Prescription", "GetPerscriptionDetailes", PrescriptionID);
            RenderingFunction(data);
        }
        catch (error) {
            if (error) {
                console.error(error);
            }
        }
    });
}
function handleDownload(prescriptionID) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield objActions.DownloadPDF_PrescriptionFile(prescriptionID);
        }
        catch (error) {
            if (error) {
                console.error(error);
            }
        }
    });
}
function handleView(prescriptionID) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            openModal("diagView");
            if (medicationsLayout !== null) {
                medicationsLayout.innerHTML = '';
            }
            yield LoadPrescriptionDetail(prescriptionID, renderPrescriptionDetails);
        }
        catch (error) {
            if (error) {
                console.error(error);
            }
        }
    });
}
document.addEventListener("DOMContentLoaded", () => __awaiter(void 0, void 0, void 0, function* () {
    yield GetAllPrescriptionsForDoctor(Doctor.doctorID, renderPrescriptions);
}));
