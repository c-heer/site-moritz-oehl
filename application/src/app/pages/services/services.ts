import { Component } from '@angular/core';
import { Icon } from '../../icon';
import * as icons from '../../icons';

@Component({
  selector: 'app-services',
  templateUrl: './services.html',
  imports: [Icon],
})
export class Services {
  protected readonly icons = icons;
}
