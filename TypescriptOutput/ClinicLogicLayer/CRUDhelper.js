var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const API_Base = "http://localhost:5202/api";
export function Post(obj, ControllerName, endPoint) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield fetch(`${API_Base}/${ControllerName}/${endPoint}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(obj)
            });
            const data = yield res.json();
            if (!res.ok) {
                console.log(`HTTP ${res.status}`);
                return false;
            }
            return true;
        }
        catch (e) {
            console.log(`error ${e.message}`);
            return false;
        }
    });
}
export function Get(ControllerName, endPoint) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield fetch(`${API_Base}/${ControllerName}/${endPoint}`, {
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
export function GetByAttribute(ControllerName, endPoint, attribute) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield fetch(`${API_Base}/${ControllerName}/${endPoint}/${attribute}`, {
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
export function Delete(Id, ControllerName, endPoint) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch(`${API_Base}/${ControllerName}/${endPoint}/${Id}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json'
                }
            });
            if (!response.ok) {
                // Handle 400 / 404 / other errors
                const errorText = yield response.text();
                console.log(errorText || `Failed to delete (${response.status})`);
                return false;
            }
            return true;
        }
        catch (error) {
            console.error('Error deleting patient:', error.message);
            return false;
        }
    });
}
export function Put(Id, NewData, ControllerName, endPoint) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield fetch(`${API_Base}/${ControllerName}/${endPoint}/${Id}`, {
                method: "PUT",
                headers: {
                    'Content-Type': 'application/json',
                    "Accept": "application/json"
                },
                body: JSON.stringify(NewData)
            });
            if (res.ok) {
                const message = yield res.text();
                console.log('Success:', message);
                return true;
            }
        }
        catch (e) {
            console.log(e.message);
            return false;
        }
    });
}
export function PostWithDataReturned(obj, ControllerName, endPoint) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield fetch(`${API_Base}/${ControllerName}/${endPoint}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(obj)
            });
            const data = yield res.json();
            if (!res.ok) {
                console.log(`HTTP ${res.status}`);
                return null;
            }
            return data;
        }
        catch (e) {
            console.log(`error ${e.message}`);
            return null;
        }
    });
}
export function PostByAttribute(obj, ControllerName, endPoint, Attribute) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const res = yield fetch(`${API_Base}/${ControllerName}/${endPoint}/${Attribute}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(obj)
            });
            const data = yield res.json();
            if (!res.ok) {
                console.log(`HTTP ${res.status}`);
                return null;
            }
            return data;
        }
        catch (e) {
            console.log(`error ${e.message}`);
            return null;
        }
    });
}
export function PostForFile(ControllerName, endPoint, routeParam) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const url = `${API_Base}/${ControllerName}/${endPoint}/${encodeURIComponent(routeParam)}`;
            const res = yield fetch(url, {
                method: "POST",
                headers: {
                    "Accept": "application/pdf" // ask for a PDF, NOT JSON
                    // no Content-Type, no body — the ID is in the route
                }
            });
            if (!res.ok) {
                // try to read error text, but don't assume JSON
                const text = yield res.text().catch(() => "");
                console.log(`HTTP ${res.status} ${text}`);
                return null;
            }
            const blob = yield res.blob();
            // filename from Content-Disposition if present, else fallback
            const disposition = res.headers.get("Content-Disposition") || "";
            const match = disposition.match(/filename\*?=(?:UTF-8'')?"?([^";]+)"?/i);
            const fileName = match ? decodeURIComponent(match[1]) : "file.pdf";
            return { blob, fileName };
        }
        catch (e) {
            console.log(`error ${e.message}`);
            return null;
        }
    });
}
