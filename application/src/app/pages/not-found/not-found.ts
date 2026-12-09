import { Component } from '@angular/core';
import { Icon } from '../../icon';
import * as icons from '../../icons';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.html',
  imports: [Icon],
})
export class NotFound {
  protected readonly icons = icons;
}
