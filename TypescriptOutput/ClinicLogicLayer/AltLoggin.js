"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const UI = {
    ErrorMessage: document.getElementById("lbInvalid"),
    frmLogin: document.getElementById("loginForm")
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
function SecondaryAuthenticationMethod(email, phone) {
    return __awaiter(this, void 0, void 0, function* () {
        if (!CheckInputs(email, "Invalid username") ||
            !CheckInputs(phone, "Invalid password")) {
            return false;
        }
        SetError("");
        try {
            const res = yield fetch(`${API_Base}/Sec-auth`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({ email, phone })
            });
            const data = yield res.json();
            if (!res.ok) {
                SetError(data.message || `HTTP ${res.status}`);
                return false;
            }
            return true;
        }
        catch (e) {
            SetError(e.message || "Network error");
            return false;
        }
    });
}
UI.frmLogin.addEventListener("submit", (event) => __awaiter(void 0, void 0, void 0, function* () {
    event.preventDefault();
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const res = yield SecondaryAuthenticationMethod(email, phone);
    if (res) {
        window.open('index.html', '_self');
    }
    else {
        SetError("your account does'nt exist as an admin");
    }
}));
