// module for shared repetitive action between almost every Role
import * as objCRUD from "./CRUDhelper.js";

export async function UpdateAppointementForPatient(patientID , newObj)
{
try {
 const res = await objCRUD.Put(patientID , newObj , "Appointment" , "UpdateAppointment");
 return res;  
} catch (error) {
    throw new Error(error.message);
}
return false;
}

export async function ChangeAppointmentStatusToInProgress(appointmentID)
{
try {
 const res = await objCRUD.Put(appointmentID , null , "Appointment" , "InProgressAppointment");
 return res;  
} catch (error) {
    throw new Error(error.message);
}
}

export async function AddNewMedicalRecord(aggregatedObj) {
    try {
       return await objCRUD.PostWithDataReturned(aggregatedObj , "MedicalRecords" , "AddMedicalRecord");
    } catch (error) {
            throw new Error(error.message);
    }

} 

export async function addNewPrescription(PrescriptionObject)
{
    try {
       return await objCRUD.PostWithDataReturned(PrescriptionObject , "Prescription" , "AddNewPrescription");
    } catch (error) {
            throw new Error(error.message);
    }
}

export async function DownloadPDF_PrescriptionFile(PrescriptionID)
{
    try {
        const result = await objCRUD.PostForFile("Prescription" , "TurnPrescriptionToPdf_File",  PrescriptionID)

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

    } catch (error) {
        throw new Error(error.message);
    }
}

export async function GetDoctorSchedule(doctorID , RenderingFunction)
{
    try {
      const res =  await objCRUD.GetByAttribute("Doctors","GetListOfScheduelByDoctorID" ,doctorID);
      if (RenderingFunction !== null) {
        RenderingFunction(res);
      }
        return res ;
    } catch (error) {
        throw new Error(error.message);
    }
}

export async function RequstEditingDoctorScheduel(RequstObj)
{
    try {
        const res = await objCRUD.Post(RequstObj ,"Doctors","RequestEditingScheduel");
        return res;
    } catch (error) {
        throw new Error(error.message);
    }

}


