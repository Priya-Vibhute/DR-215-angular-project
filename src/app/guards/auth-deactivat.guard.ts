import { CanDeactivateFn } from '@angular/router';



export interface Deactivate
{
   canExit:()=>boolean
}

export const authDeactivatGuard: CanDeactivateFn<Deactivate> = 
(component, currentRoute, currentState, nextState) => {
  return component.canExit();
};
