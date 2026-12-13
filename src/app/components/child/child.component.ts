import { Component, ElementRef, Input, SimpleChange, ViewChild } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {

  @ViewChild('para') paragraph!:ElementRef;

  @Input() name="Nisha"

  constructor()
  {
    console.log("constructor",this.name)
  }

  ngOnInit()
  {
     console.log("ngOnInit",this.name,this.paragraph)
  }

  ngOnChanges(changes: SimpleChange)
  {
    console.log("ngOnChanges",this.name,changes,this.paragraph)
  }

  ngDoCheck()
  {
    console.log("ngDoCheck",this.paragraph)
  }

  ngOnDestroy()
  {
    console.log("Component destroyed")
  }

  ngAfterContentInit()
  {
    console.log("ngAfterContentInit",this.paragraph)
  }

  ngAfterContentChecked()
  {
      console.log("ngAfterContentChecked",this.paragraph)
  }


  ngAfterViewInit()
  {
    console.log("ngAfterViewInit",this.paragraph)
  }


  changeStyle()
  {
    console.log(this.paragraph.nativeElement)
    this.paragraph.nativeElement.style.color='red';
  }



}

