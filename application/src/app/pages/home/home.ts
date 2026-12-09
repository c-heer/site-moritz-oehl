import { Component } from '@angular/core';
import { Icon } from '../../icon';
import * as icons from '../../icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  imports: [Icon],
})
export class Home {
  protected readonly icons = icons;
}
