import { Component } from '@angular/core';
import { RouterModule, RouterOutlet  } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { HeaderComponent } from './components/header/header.component';
import {
  trigger,
  transition,
  style,
  animate,
  query,
  group,
} from '@angular/animations';


@Component({
  selector: 'app-root',
  imports: [HttpClientModule, RouterModule, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  animations:[trigger('routeAnimations', [
      transition('* <=> *', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ])
    ])],
})
export class AppComponent {
  title = 'BlogSite';
  prepareRoute(outlet: RouterOutlet): string {
    return outlet?.activatedRouteData?.['animation'];
  }
}
