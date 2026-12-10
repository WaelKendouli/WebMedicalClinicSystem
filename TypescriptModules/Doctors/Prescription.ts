import * as obj_crud from '../../ClinicLogicLayer/CRUDhelper.js'
import * as objCurrentDoctor from '../../ClinicLogicLayer/CurrentObject.js' 

const Doctor = objCurrentDoctor.GetCurrent("current_loggedIn_User");

export interface Prescription {
    PrescriptionID: number;
    MedicalRecordID: number;
    PatientName: string | null;  
    IssueDate: Date;            
}


export async function GetAllPrescriptionsForDoctor(DoctorID: number , RenderingFunction: (data: Prescription[]) => void) {
    
    try {
        const ListOfPrescriptions = await obj_crud.GetByAttribute("Prescription" , "GetListOfPrescriptions" , DoctorID) as Prescription[];
        await RenderingFunction(ListOfPrescriptions)

    } catch (error) {
        if (error as Error) {
            console.error(error);
        }
    }

}

