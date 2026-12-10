var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import * as objCRUD from './CRUDhelper.js';
import * as objCurrent from './CurrentObject.js';
import * as objActions from './h_CommonActionsModule.js';
import * as objSpinner from './SpinnerHelper.js';
const Doctor = objCurrent.GetCurrent("current_loggedIn_User");
const Days = {
    1: "Sunday",
    2: "Monday",
    3: "Tuesday",
    4: "Wednesday",
    5: "Thursday",
    6: "Friday",
    7: "Saturday"
};
const UI = {
    elements: {
        selDays: document.getElementById("selDays"),
        txtStart: document.getElementById("txtStart"),
        txtEnd: document.getElementById("txtEnd"),
        txtReason: document.getElementById("txtReason"),
        msg: document.getElementById("msg"),
        tableContainer: document.getElementById("tableContainer")
    },
    buttons: {
        btnRequest: document.getElementById("btnRequest")
    },
    spinners: {
        spnRequest: "spnRequest",
        spnLoading: "spnLoading"
    }
};
function renderScheduleTable(scheduleData) {
    UI.elements.tableContainer.innerHTML = "";
    if (!scheduleData || scheduleData.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="text-center text-muted">No schedule found.</td></tr>`;
        return;
    }
    // Loop through the data and build rows
    scheduleData.forEach((item, index) => {
        // Get the day name from the dictionary, fallback to "Unknown"
        const dayName = Days[item.dayOfWeek] || Days[item.DayOfWeek] || "Unknown Day";
        // Format the times (assuming API sends strings like "09:00:00")
        // Note: JSON usually serializes C# properties to camelCase (e.g., scheduleID, startTime)
        const startTime = formatTimeSpan(item.startTime || item.StartTime);
        const endTime = formatTimeSpan(item.endTime || item.EndTime);
        // Create the row HTML
        const row = `
            <tr>
                <th scope="row">${index + 1}</th>
                <td class="fw-semibold">${dayName}</td>
                <td>${startTime}</td>
                <td>${endTime}</td>
            </tr>
        `;
        // Append to table body
        UI.elements.tableContainer.insertAdjacentHTML("beforeend", row);
    });
}
/**
 * Helper to format C# TimeSpan strings (e.g., "14:30:00") to "02:30 PM"
 */
function formatTimeSpan(timeString) {
    if (!timeString)
        return "-";
    // Split "14:30:00" into hours and minutes
    const parts = timeString.split(":");
    if (parts.length < 2)
        return timeString;
    let hours = parseInt(parts[0], 10);
    const minutes = parts[1];
    const ampm = hours >= 12 ? 'PM' : 'AM';
    // Convert 24h to 12h format
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    return `${hours.toString().padStart(2, '0')}:${minutes} ${ampm}`;
}
function LoadScheduel() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            objSpinner.ShowSpinner(UI.spinners.spnLoading);
            yield objActions.GetDoctorSchedule(Doctor.doctorID, renderScheduleTable);
            objSpinner.HideSpinner(UI.spinners.spnLoading);
        }
        catch (error) {
            throw new Error(error.message);
        }
    });
}
function CreateScheduleRequestObject() {
    // 1. Get the values from the UI
    const dayOfWeek = parseInt(UI.elements.selDays.value, 10);
    const startTime = UI.elements.txtStart.value;
    const endTime = UI.elements.txtEnd.value;
    const reason = UI.elements.txtReason.value.trim();
    if (!startTime || !endTime) {
        throw new Error("Please fill in both Start Time and End Time.");
    }
    if (!reason) {
        throw new Error("Please provide a reason for the schedule edit.");
    }
    const formattedStart = startTime.length === 5 ? `${startTime}:00` : startTime;
    const formattedEnd = endTime.length === 5 ? `${endTime}:00` : endTime;
    return {
        reqID: 0,
        scheduleID: 0,
        doctorID: Doctor.doctorID,
        dayOfWeek: dayOfWeek,
        startTime: formattedStart,
        endTime: formattedEnd,
        reason: reason
    };
}
function RequestNewScheduel() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            objSpinner.ShowSpinner(UI.spinners.spnRequest);
            const obj = CreateScheduleRequestObject();
            if (yield objActions.RequstEditingDoctorScheduel(obj)) {
                console.log("Requst submitted successfully");
            }
            else {
                console.log("Requst submition failed");
            }
        }
        catch (error) {
            throw new Error(error.message);
        }
        finally {
            objSpinner.HideSpinner(UI.spinners.spnRequest);
        }
    });
}
UI.buttons.btnRequest.addEventListener("click", () => __awaiter(void 0, void 0, void 0, function* () {
    yield RequestNewScheduel();
}));
document.addEventListener("DOMContentLoaded", () => __awaiter(void 0, void 0, void 0, function* () {
    yield LoadScheduel();
}));
