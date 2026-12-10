/* this js file is a module for repetitve
 essensial data loading method it depeends on CRUD helper.js */
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import * as CRUDHelper from './CRUDhelper.js';
export function LoadDoctors(RenderingFunction) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const data = yield CRUDHelper.Get("Doctors", "GetAllDoctors");
            RenderingFunction(data);
        }
        catch (error) {
            console.log(error.message);
        }
    });
}
export function LoadClinicServices(RenderingFunction) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const data = yield CRUDHelper.Get("ClinicServices", "GetAllSerives");
            RenderingFunction(data);
        }
        catch (error) {
            console.log(error.message);
        }
    });
}
export function LoadAllAppointmentsForPatient(RenderingFunction, patientID) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const data = yield CRUDHelper.GetByAttribute("Appointment", "GetAppointmentList", patientID);
            RenderingFunction(data);
        }
        catch (error) {
            console.log(error.message);
        }
    });
}
export function LoadAllAppointmentsForDoctor(RenderingFunction, doctorID) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const data = yield CRUDHelper.GetByAttribute("Doctors", "GetListOfAppointmentsByDoctorID", doctorID);
            RenderingFunction(data);
        }
        catch (error) {
            console.log(error.message);
        }
    });
}
export function LoadAllCancledAppointmentsForPatient(RenderingFunction, patientID) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const data = yield CRUDHelper.GetByAttribute("Appointment", "GetCancelledAppointmentList", patientID);
            RenderingFunction(data);
        }
        catch (error) {
            console.log(error.message);
        }
    });
}
export function LoadAllSpeicialities(RenderingFunction) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const data = yield CRUDHelper.Get("Doctors", "GetSpecializations");
            RenderingFunction(data);
        }
        catch (error) {
            console.log(error.message);
        }
    });
}
export function LoadAllMedications(RenderingFunction) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const data = yield CRUDHelper.Get("Medications", "GetListOfMedications");
            yield RenderingFunction(data);
        }
        catch (error) {
            throw new Error(error.message);
        }
    });
}
export function LoadAllCategories(RenderingFunction) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const data = yield CRUDHelper.Get("Medications", "GetListOfMedicationCategories");
            yield RenderingFunction(data);
        }
        catch (error) {
            throw new Error(error.message);
        }
    });
}
export function LoadAllDosageForms(RenderingFunction) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const data = yield CRUDHelper.Get("Medications", "GetListOfDosageForm");
            yield RenderingFunction(data);
        }
        catch (error) {
            throw new Error(error.message);
        }
    });
}
