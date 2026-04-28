// import {
//   ApplicationConfig,
//   provideBrowserGlobalErrorListeners
// } from '@angular/core';

// import {
//   provideRouter,
//   withRouterConfig
// } from '@angular/router';

// import { provideHttpClient } from '@angular/common/http';

// import { routes } from './app.routes';

// export const appConfig: ApplicationConfig = {

//   providers: [

//     provideBrowserGlobalErrorListeners(),

//     provideRouter(
//       routes,

//       withRouterConfig({
//         onSameUrlNavigation: 'reload'
//       })

//     ),

//     provideHttpClient()

//   ]

// };



import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  importProvidersFrom
} from '@angular/core';

import {
  provideRouter,
  withRouterConfig
} from '@angular/router';

import { provideHttpClient } from '@angular/common/http';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {

  providers: [

    provideBrowserGlobalErrorListeners(),

    provideRouter(
      routes,
      withRouterConfig({
        onSameUrlNavigation: 'reload'
      })
    ),

    provideHttpClient(),

    importProvidersFrom(
      BrowserAnimationsModule,

      ToastrModule.forRoot({

        positionClass: 'toast-top-right',

        timeOut: 2500,

        closeButton: true,

        progressBar: true,

        newestOnTop: true,

        preventDuplicates: true

      })
    )

  ]

};
