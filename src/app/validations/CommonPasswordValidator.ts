import { AbstractControl, ValidationErrors } from "@angular/forms";



export function CommonPasswordValidator(control:AbstractControl) :ValidationErrors | null
{
    let commonPasswords=["Password@123","User@12345"]

    if(commonPasswords.includes(control.value))
        return {"commonpassword":true}
    else 
        return null;

}