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
function loadComponent(selector, url) {
    return __awaiter(this, void 0, void 0, function* () {
        const container = document.querySelector(selector);
        if (!container) {
            return;
        }
        const res = yield fetch(url);
        container.innerHTML = yield res.text();
    });
}
loadComponent("#header-placeholder", "forms/elements/header.html");
loadComponent("#footer-placeholder", "forms/elements/footer.html");
loadComponent("#User-sidebar-placeholder", "forms/elements/UserSidebar.html");
loadComponent("#Doctor-header-placeholder", "forms/elements/DoctorGatewayHeader.html");
