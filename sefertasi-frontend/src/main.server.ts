
import 'zone.js/node';

// 2) Node.js’e XMLHttpRequest eklemek için xhr2
import { XMLHttpRequest as XHR2 } from 'xhr2';
;(globalThis as any).XMLHttpRequest = XHR2;
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { config } from './app/app.config.server';

const bootstrap = () => bootstrapApplication(AppComponent, config);

export default bootstrap;
