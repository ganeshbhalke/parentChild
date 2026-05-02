import { Component, Input, OnInit } from '@angular/core';
import { Iperson } from './modules/person';
import { Ipost } from './modules/post';

@Component({
  selector: 'app-one',
  templateUrl: './one.component.html',
  styleUrls: ['./one.component.scss']
})
export class OneComponent implements OnInit {
  @Input () getperson! : Iperson

  @Input () getpost! :Ipost[]

  
  title = 'I Love Angular';
  title1 = 'I Love JavaScript';
 

  constructor() { }

  ngOnInit(): void {
  }

}
