import { Component } from '@angular/core';
import { Icon } from '../../icon';
import * as icons from '../../icons';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  imports: [Icon],
})
export class Contact {
  protected readonly icons = icons;
}
