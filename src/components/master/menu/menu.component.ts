import { Component, inject } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { EnvconfigService } from '../../../_services/envconfig.service';
@Component({
  selector: 'app-menu',
  imports: [MatButtonModule, MatMenuModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {

  // private _serviceAppConfig = inject(EnvconfigService)
  // ngOnInit() {
  //   console.log(this._serviceAppConfig.apiUrl);
  // }
}
