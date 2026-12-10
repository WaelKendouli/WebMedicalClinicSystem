var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// module for shared repetitive action between almost every Role
import * as objCRUD from "./CRUDhelper.js";
export function UpdateAppointementForPatient(patientID, newObj) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield objCRUD.Put(patientID, newObj, "Appointment", "UpdateAppointment");
            return res;
        }
        catch (error) {
            throw new Error(error.message);
        }
        return false;
    });
}
export function ChangeAppointmentStatusToInProgress(appointmentID) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield objCRUD.Put(appointmentID, null, "Appointment", "InProgressAppointment");
            return res;
        }
        catch (error) {
            throw new Error(error.message);
        }
    });
}
export function AddNewMedicalRecord(aggregatedObj) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            return yield objCRUD.PostWithDataReturned(aggregatedObj, "MedicalRecords", "AddMedicalRecord");
        }
        catch (error) {
            throw new Error(error.message);
        }
    });
}
export function addNewPrescription(PrescriptionObject) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            return yield objCRUD.PostWithDataReturned(PrescriptionObject, "Prescription", "AddNewPrescription");
        }
        catch (error) {
            throw new Error(error.message);
        }
    });
}
export function DownloadPDF_PrescriptionFile(PrescriptionID) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const result = yield objCRUD.PostForFile("Prescription", "TurnPrescriptionToPdf_File", PrescriptionID);
            if (!result) {
                throw new Error("Failed to generate prescription PDF.");
            }
            const { blob, fileName } = result;
            // Trigger local save on the user's machine
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
            return { fileName };
        }
        catch (error) {
            throw new Error(error.message);
        }
    });
}
export function GetDoctorSchedule(doctorID, RenderingFunction) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield objCRUD.GetByAttribute("Doctors", "GetListOfScheduelByDoctorID", doctorID);
            if (RenderingFunction !== null) {
                RenderingFunction(res);
            }
            return res;
        }
        catch (error) {
            throw new Error(error.message);
        }
    });
}
export function RequstEditingDoctorScheduel(RequstObj) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield objCRUD.Post(RequstObj, "Doctors", "RequestEditingScheduel");
            return res;
        }
        catch (error) {
            throw new Error(error.message);
        }
    });
}
