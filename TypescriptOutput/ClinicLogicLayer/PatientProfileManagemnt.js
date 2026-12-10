var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import * as CRUD_API from './CRUDhelper.js';
import * as LoggedInUser from './CurrentObject.js';
const ObjName = 'current_loggedIn_User';
/* ---------- HEADER / ACTION BUTTONS ---------- */
var HeaderUI = {
    editProfileBtn: document.querySelector('[data-bs-target="#editProfileModal"]'),
    changePhotoBtn: document.querySelector('[data-bs-target="#changeMyPhoto"]'),
    changePasswordBtn: document.querySelector('[data-bs-target="#changeMyPassword"]'),
    avatarImg: document.querySelector('.profile-avatar'),
    nameHeading: document.querySelector('.profile-header h1'),
    statusBadge: document.querySelector('.profile-header .badge')
};
/* ---------- MAIN INFO (read-only display) ---------- */
var MainInfoUI = {
    email: document.getElementById('your-email'),
    phone: document.getElementById('your-phone'),
    firstName: document.getElementById('your-fname'),
    lastName: document.getElementById('your-lname'),
    gender: document.getElementById('your-gender'),
    dob: document.getElementById('your-dob'),
};
/* ---------- EDIT PROFILE MODAL ---------- */
const EditProfileUI = {
    modalEl: document.getElementById('editProfileModal'),
    form: document.getElementById('editProfileForm'),
    inputs: {
        firstName: document.getElementById('edit-fname'),
        lastName: document.getElementById('edit-lname'),
        email: document.getElementById('edit-email'),
        phone: document.getElementById('edit-phone'),
        gender: document.getElementById('edit-gender'),
        dob: document.getElementById('edit-dob'),
        address: document.getElementById('edit-address')
    },
    buttons: {
        cancel: document.querySelector('#editProfileModal [data-bs-dismiss="modal"]'),
        submit: document.querySelector('#editProfileForm button[type="submit"]')
    },
    spinner: {
        loadingSpinner: document.getElementById('spinner'),
        HideSpinner: function () {
            if (this.loadingSpinner)
                this.loadingSpinner.classList.add('d-none');
        },
        ShowSpinner: function () {
            if (this.loadingSpinner)
                this.loadingSpinner.classList.remove('d-none');
        }
    }
};
/* ---------- CHANGE PASSWORD MODAL ---------- */
var ChangePasswordUI = {
    modalEl: document.getElementById('changeMyPassword'),
    form: document.getElementById('changeMyPasswordForm'),
    inputs: {
        previous: document.getElementById('prv-password'),
        newPwd: document.getElementById('new-password'),
        confirm: document.getElementById('confirm-password')
    },
    buttons: {
        cancel: document.querySelector('#changeMyPassword [data-bs-dismiss="modal"]'),
        submit: document.querySelector('#changeMyPasswordForm button[type="submit"]')
    }
};
const Toast = {
    el: document.getElementById('tst'),
    titleEl: document.getElementById('tst-Title'),
    msgEl: document.getElementById('tst-message'),
    // Bootstrap colors we support
    variants: {
        success: 'bg-success',
        danger: 'bg-danger',
        warning: 'bg-warning',
        info: 'bg-info',
        primary: 'bg-primary',
        dark: 'bg-dark'
    },
    /** Set the toast color by variant name (success | danger | warning | info | primary | dark) */
    setColor: function (variant) {
        // Remove any existing bg-* class
        Object.keys(this.variants).forEach(function (key) {
            Toast.el.classList.remove(Toast.variants[key]);
        });
        // Add the requested one (fallback to success)
        var cls = this.variants[variant] || this.variants.success;
        this.el.classList.add(cls);
    },
    /** Show the toast with a title + message + color */
    show: function (message, variant, title) {
        this.titleEl.textContent = title || (variant === 'danger' ? 'Error' : 'Success');
        this.msgEl.textContent = message || '';
        this.setColor(variant || 'success');
        this.el.classList.add('show');
        this.el.style.display = 'block';
        // Auto-hide after 4 seconds
        clearTimeout(this._timer);
        this._timer = setTimeout(function () {
            Toast.el.classList.remove('show');
            Toast.el.style.display = 'none';
        }, 4000);
    },
    hide: function () {
        clearTimeout(this._timer);
        this.el.classList.remove('show');
        this.el.style.display = 'none';
    }
};
/* ---------- Shortcuts ---------- */
function toastSuccess(message, title) {
    Toast.show(message, 'success', title || 'Success');
}
function toastError(message, title) {
    Toast.show(message, 'danger', title || 'Error');
}
/* ---------- CHANGE PHOTO MODAL ---------- */
var ChangePhotoUI = {
    modalEl: document.getElementById('changeMyPhoto'),
    form: document.getElementById('changeMyPhotoForm'),
    previewImg: document.querySelector('#changeMyPhoto img'),
    chooseBtn: document.querySelector('#changeMyPhoto button.btn-primary')
};
var ProfileSync = {
    /** Fill edit-profile form with current displayed values */
    hydrateEditForm: function () {
        EditProfileUI.inputs.firstName.value = MainInfoUI.firstName.textContent.trim();
        EditProfileUI.inputs.lastName.value = MainInfoUI.lastName.textContent.trim();
        EditProfileUI.inputs.email.value = MainInfoUI.email.textContent.trim();
        EditProfileUI.inputs.phone.value = MainInfoUI.phone.textContent.trim();
        EditProfileUI.inputs.gender.value = MainInfoUI.gender.textContent.trim();
        var dobText = MainInfoUI.dob.textContent.trim();
        if (/^\d{4}-\d{2}-\d{2}$/.test(dobText)) {
            EditProfileUI.inputs.dob.value = dobText;
        }
    },
    /** Push form values into displayed main info */
    applyEditProfile: function () {
        MainInfoUI.firstName.textContent = EditProfileUI.inputs.firstName.value;
        MainInfoUI.lastName.textContent = EditProfileUI.inputs.lastName.value;
        MainInfoUI.email.textContent = EditProfileUI.inputs.email.value;
        MainInfoUI.phone.textContent = EditProfileUI.inputs.phone.value;
        MainInfoUI.gender.textContent = EditProfileUI.inputs.gender.value;
        if (EditProfileUI.inputs.dob.value) {
            MainInfoUI.dob.textContent = EditProfileUI.inputs.dob.value;
        }
    },
    /** True if new password matches confirmation and is non-empty */
    isPasswordChangeValid: function () {
        var n = ChangePasswordUI.inputs.newPwd.value;
        var c = ChangePasswordUI.inputs.confirm.value;
        return n.length > 0 && n === c;
    }
};
function UpdateMainUserData() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            // 1. Read current patient from local storage
            let currentPatientData = LoggedInUser.GetCurrent(ObjName);
            if (!currentPatientData) {
                toastError('No logged-in patient found.');
                return false;
            }
            // 2. Pull edited values from the edit-profile modal inputs
            const inputs = EditProfileUI.inputs;
            const updatedPatient = {
                patientID: currentPatientData.patientID, // from URL
                userID: currentPatientData.userID, // unchanged
                username: currentPatientData.username, // unchanged
                hashedPassword: currentPatientData.hashedPassword, // unchanged (password is updated elsewhere)
                firstName: inputs.firstName.value.trim(),
                lastName: inputs.lastName.value.trim(),
                email: inputs.email.value.trim(),
                phone: inputs.phone.value.trim(),
                gender: inputs.gender.value === 'Male', // bool: true = Male
                dateOfBirth: inputs.dob.value
                    ? new Date(inputs.dob.value).toISOString()
                    : currentPatientData.DateOfBirth,
                address: inputs.address.value
            };
            if (!updatedPatient.firstName || !updatedPatient.lastName) {
                toastError('First name and last name are required.');
                return false;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updatedPatient.email)) {
                toastError('Please enter a valid email address.');
                return false;
            }
            EditProfileUI.spinner.ShowSpinner();
            const response = yield CRUD_API.Put(updatedPatient.userID, updatedPatient, 'Patient', 'UpdatePatient');
            EditProfileUI.spinner.HideSpinner();
            // 5. Handle result
            if (response && response.ok) {
                // Update local storage so next read is fresh
                LoggedInUser.SetCurrent(updatedPatient, ObjName); // adjust to your API name
                ProfileSync.applyEditProfile(); // update the on-screen card
                toastSuccess('Profile updated successfully.');
                return true;
            }
            return false;
        }
        catch (error) {
            console.error(error);
            toastError('Unexpected error: ' + error.message);
            return false;
        }
    });
}
EditProfileUI.form.addEventListener("submit", (e) => __awaiter(void 0, void 0, void 0, function* () {
    e.preventDefault();
    yield UpdateMainUserData();
}));
