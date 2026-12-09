import { RenderMode, ServerRoute } from '@angular/ssr';

// Every page is prerendered into <path>/index.html at build time; unknown URLs get 404/index.html from the host
export const serverRoutes: ServerRoute[] = [{ path: '**', renderMode: RenderMode.Prerender }];
