var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { GetCurrent, SetCurrent } from './CurrentObject.js';
const UI = {
    ErrorMessage: document.getElementById("lbInvalid"),
    frmLogin: document.getElementById("loginForm"),
    link: document.getElementById("lnSecondAuth")
};
function SetError(message) {
    if (!message) {
        UI.ErrorMessage.style.display = "flex";
        UI.ErrorMessage.textContent = message;
        return;
    }
    UI.ErrorMessage.style.display = "none";
}
function CheckInputs(value, message) {
    if (!value || !value.trim()) {
        SetError(message);
        return false;
    }
    return true;
}
const API_Base = "http://localhost:5202/api/Clinic";
function LinkShow(elm) {
    if (elm.checked) {
        elm.checked = false;
    }
    else {
        elm.checked = true;
    }
}
function RedirectUsersBasedOnThierRole(res) {
    const Pages = {
        "Patient": 'PatientGateway.html',
        "Doctor": "DoctorsGateway.html"
    };
    return Pages[res.role];
}
function PrimaryAuthenticationMethod(username_1, password_1) {
    return __awaiter(this, arguments, void 0, function* (username, password, email = "", phone = "") {
        if (!CheckInputs(username, "Invalid username") ||
            !CheckInputs(password, "Invalid password")) {
            return false;
        }
        SetError("");
        try {
            const res = yield fetch(`${API_Base}/auth`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({ username, password, email, phone })
            });
            const data = yield res.json();
            if (!res.ok) {
                SetError(data.message || `HTTP ${res.status}`);
                return null;
            }
            localStorage.clear();
            SetCurrent("current_loggedIn_User", data);
            return data;
        }
        catch (e) {
            SetError(e.message || "Network error");
            return null;
        }
    });
}
UI.frmLogin.addEventListener("submit", (event) => __awaiter(void 0, void 0, void 0, function* () {
    event.preventDefault();
    const Username = document.getElementById("username").value;
    const Password = document.getElementById("password").value;
    const res = yield PrimaryAuthenticationMethod(Username, Password);
    if (res !== null) {
        window.location.href = RedirectUsersBasedOnThierRole(res);
    }
}));
