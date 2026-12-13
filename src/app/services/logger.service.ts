import { Injectable } from '@angular/core';

@Injectable()
export class LoggerService {

  constructor() { }

  printWarning(msg:string)
  {
     console.warn("Warning >>>>>>>>>>>>>",msg)
  }
  
}
