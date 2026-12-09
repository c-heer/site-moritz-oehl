import { Component } from '@angular/core';
import { Icon } from '../../icon';
import * as icons from '../../icons';

// A business card: who he is, and the way to his career, his texts and to him.
// He offers no services, so nothing on the site may read like an offer
@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  imports: [Icon],
})
export class Home {
  protected readonly icons = icons;
}
