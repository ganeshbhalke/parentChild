import { Component } from '@angular/core';
import { Iperson } from './shared/component/one/modules/person';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
   person: Iperson={
            fname:'ganesh',
            lname:'bhalke',
            age:22
  }

   posts = [
  {
    userId: 1,
    id: 1,
    title: 'are or make repel provide blinded except option reprehend',
    body: 'because and undertakes takes upon the objections that follow expeditiously and when reprehends'
  },

{
    userId: 2,
    id: 2,
    title: 'provide or avoid consequences of pleasure or pain',
    body: 'he rejects pleasures to secure other greater pleasures or else he endures pains to avoid worse pains'
  },
  {
    userId: 3,
    id: 3,
    title: 'seeking truth and avoiding false impressions',
    body: 'all actions are to be judged by their outcomes and one must choose wisely between pleasure and pain'
  },
   {
    userId: 1,
    id: 1,
    title: 'understanding component-based architecture in angular',
    body: 'components help break down the UI into reusable and manageable pieces making development more structured and scalable'
  },
  {
    userId: 2,
    id: 2,
    title: 'handling asynchronous data using rxjs observables',
    body: 'rxjs allows developers to work with async data streams efficiently using operators like map filter and switchMap'
  },
  {
    userId: 3,
    id: 3,
    title: 'building responsive layouts using bootstrap grid system',
    body: 'bootstrap grid helps in creating responsive layouts using rows and columns making UI adaptable across devices'
  },
  {
    userId: 4,
    id: 4,
    title: 'using services in angular for data sharing',
    body: 'services provide a way to share data and logic between components using dependency injection'
  },
  {
    userId: 5,
    id: 5,
    title: 'routing in angular for single page applications',
    body: 'angular routing enables navigation between different components without reloading the page improving user experience'
  },
  {
    userId: 6,
    id: 6,
    title: 'routing in angular for single page applications',
    body: 'angular routing enables navigation between different components without reloading the page improving user experience'
  }
];
}
