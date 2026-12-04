import * as objCRUD from './CRUDhelper.js';
import * as objCurrent from './CurrentObject.js'
import * as objActions from './h_CommonActionsModule.js'
import * as objSpinner from './SpinnerHelper.js'

const Days = {
    1 : "Sunday" ,
    2 : "Monday" ,
    3 : "Tuesday" ,
    4 : "Wednesday" ,
    5 : "Thursday" ,
    6 : "Friday" ,
    7 : "Saturday"
}

const UI = {
    elements : {
        selDays : document.getElementById("selDays") ,
        txtStart: document.getElementById("txtStart") ,
        txtEnd : document.getElementById("txtEnd") ,
        txtReason: document.getElementById("txtReason") ,
        msg : document.getElementById("msg") ,
        tableContainer: document.getElementById("tableContainer")
    } ,
    buttons : {
        btnRequest : document.getElementById("btnRequest")
    },
    spinners : {
        spnRequest : document.getElementById("spnRequest"), 
        spnLoading : document.getElementById("spnLoading")
    }
}

