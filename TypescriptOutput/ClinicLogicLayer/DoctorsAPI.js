var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const API_Base = "http://localhost:5202/api/Doctors";
export function extGetAllDoctors() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield fetch(`${API_Base}/GetAllDoctors`, {
                method: "GET",
                headers: {
                    "Accept": "application/json"
                }
            });
            if (!res.ok) {
                console.log(`HTTP ${res.status}`);
                return null;
            }
            const data = yield res.json();
            return data;
        }
        catch (e) {
            console.log(`${e.message}`);
            return null;
        }
    });
}
export let dicSpercialzationbyID;
export function extGetSpeciSpecializations() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield fetch(`${API_Base}/GetSpecializations`, {
                method: "GET",
                headers: {
                    "Accept": "application/json"
                }
            });
            if (!res.ok) {
                console.log(`HTTP ${res.status}`);
                return null;
            }
            const dic = yield res.json();
            dicSpercialzationbyID = Object.fromEntries(Object.entries(dic).map(([key, value]) => [value, key]));
            return dic;
        }
        catch (e) {
            console.log(`error ${e.message}`);
        }
    });
}
