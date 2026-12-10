var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import * as Objspinner from './SpinnerHelper.js';
import * as ObjActions from './h_CommonActionsModule.js';
import * as ObjCurrent from './CurrentObject.js';
function getRandomThreeDigit() {
    return Math.floor(Math.random() * 900) + 100;
}
function getThreeRandomLetters() {
    const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let result = '';
    for (let i = 0; i < 3; i++) {
        const randomIndex = Math.floor(Math.random() * letters.length);
        result += letters[randomIndex];
    }
    return result;
}
const Spinners = {
    Main: "spnSaveChanges"
};
const Appointment = ObjCurrent.GetCurrent("SelectedAppointment");
const CurrentDoctor = ObjCurrent.GetCurrent("current_loggedIn_User");
const UI = {
    btnSend: document.getElementById("btnSave")
};
function submitMedicalRecord(doctorID, patientID, appointmentID) {
    return __awaiter(this, void 0, void 0, function* () {
        // 1. Get General Information
        const description = document.getElementById("txtDescription").value;
        const additionalNotes = document.getElementById("txtAdditionalNotes").value;
        // 2. Get Vitals (Parsing to numbers/decimals, using 0 or defaults if empty)
        const height = parseFloat(document.getElementById("txtHeight").value) || 0;
        const weight = parseFloat(document.getElementById("txtWeight").value) || 0;
        const bloodPressure = document.getElementById("txtBloodPressure").value;
        const temperature = parseFloat(document.getElementById("txtTemperature").value) || 0;
        const pulse = parseInt(document.getElementById("txtPulse").value) || 0;
        // 3. Get Diagnosis
        const conclusion = document.getElementById("txtConclusion").value;
        const icd10Code = document.getElementById("txtICD10Code").value;
        const payload = {
            medicalRecord: {
                medicalRecordID: 0, // 0 for new record
                description: description,
                additionalNotes: additionalNotes,
                doctorID: doctorID,
                patientID: patientID,
                appointmentID: appointmentID
            },
            vitals: {
                vitalsID: 0,
                medicalRecordID: 0,
                height: height,
                weight: weight,
                bloodPressure: bloodPressure,
                temperature: temperature,
                pulse: pulse
            },
            diagnosis: {
                diagnosisID: 0,
                medicalRecordID: 0,
                conclution: conclusion,
                icd10Code: `${getThreeRandomLetters()}-${getRandomThreeDigit()}`
            }
        };
        try {
            Objspinner.ShowSpinner(Spinners.Main);
            const data = yield ObjActions.AddNewMedicalRecord(payload);
            ObjCurrent.SetCurrent("MedicalRecord", data);
        }
        catch (error) {
            throw new Error(error.message);
        }
        finally {
            Objspinner.HideSpinner(Spinners.Main);
        }
        return true;
    });
}
UI.btnSend.addEventListener("click", () => __awaiter(void 0, void 0, void 0, function* () {
    if (yield submitMedicalRecord(CurrentDoctor.doctorID, Appointment.patientID, Appointment.appointmentID)) {
        window.location.href = 'd_PrescriptionDetails.html';
    }
}));
