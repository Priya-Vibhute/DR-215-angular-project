import { Routes } from '@angular/router';
import { DataBindingComponent } from './components/data-binding/data-binding.component';
import { HomeComponent } from './components/home/home.component';
import { InputAndOutputComponent } from './components/input-and-output/input-and-output.component';
import { PipeComponent } from './components/pipe/pipe.component';
import { DirectivesComponent } from './components/directives/directives.component';
import { ServiceComponent } from './components/service/service.component';
import { LifecycleComponent } from './components/lifecycle/lifecycle.component';
import { ObservableComponent } from './components/observable/observable.component';
import { ProductApiComponent } from './components/product-api/product-api.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { RecipeApiComponent } from './components/recipe-api/recipe-api.component';
import { ErrorComponent } from './components/error/error.component';
import { authGuard } from './guards/auth.guard';
import { BookComponent } from './components/book/book.component';
import { CreatebookComponent } from './components/createbook/createbook.component';
import { DeletebookComponent } from './components/deletebook/deletebook.component';
import { authChildGuard } from './guards/auth-child.guard';
import { ProfileComponent } from './components/profile/profile.component';
import { authDeactivatGuard } from './guards/auth-deactivat.guard';
import { authMatchGuard } from './guards/auth-match.guard';
import { FormHandling1Component } from './components/form-handling1/form-handling1.component';
import { FormHandling2Component } from './components/form-handling2/form-handling2.component';
import { SignalComponent } from './components/signal/signal.component';

export const routes: Routes = [
   {
        path:'',
        component:HomeComponent
   },
   {
     path:'data-binding',
     component:DataBindingComponent
   },
   {
    path:'input-output',
    component:InputAndOutputComponent,
    canActivate:[authGuard]
   },
   {
    path:'pipes',
    component:PipeComponent,
    canMatch:[authMatchGuard]
   },
   {
    path:'directives',
    component:DirectivesComponent
   },
   {
    path:'services',
    component:ServiceComponent
   },
   {
      path:'lifecycle',
      component:LifecycleComponent
   },
   {
      path:'observables',
      loadComponent:()=>import('./components/observable/observable.component')
      .then(c=>c.ObservableComponent)
   },
   {
      path:'product-api',
      component:ProductApiComponent
   },
   // {
   //    path:'product-detail/:productId',
   //    component:ProductDetailComponent
   // }
   {
      path:'recipes',
      component:RecipeApiComponent
   },

   {
      path:"books",
      component:BookComponent,
      canActivateChild:[authChildGuard],
      children:[
         {
            path:'create-book',
            component:CreatebookComponent
         },
         {
            path:'delete-book',
            component:DeletebookComponent
         }
      ]
   }

   ,


   {
      path:'profile',
      component:ProfileComponent,
      canDeactivate:[authDeactivatGuard]
   },

   {
      path:'form-handling-1',
      component:FormHandling1Component

   },

   {
      path:'form-handling-2',
      component:FormHandling2Component

   },

   {
      path:'signals',
      component:SignalComponent
   }


   // wild card route
   ,
   {
      path:'**',
      component:ErrorComponent
   }

];
