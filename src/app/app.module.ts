import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { LifeCycleComponent } from './demos/life-cycle/life-cycle.component';
import { LcPersonComponent } from './demos/life-cycle/lc-person/lc-person.component';
import {RouterModule} from '@angular/router';
import {AppRoutingModule} from './app-routing.module';
import { ChanageDetectionComponent } from './demos/chanage-detection/chanage-detection.component';
import { CdPersonComponent } from './demos/chanage-detection/cd-person/cd-person.component';
import { PersonDetailComponent } from './demos/chanage-detection/cd-person/person-detail/person-detail.component';
import { ViewEncapsulationComponent } from './demos/view-encapsulation/view-encapsulation.component';
import { VeEmulatedComponent } from './demos/view-encapsulation/ve-emulated/ve-emulated.component';
import { VeNativeComponent } from './demos/view-encapsulation/ve-native/ve-native.component';
import { VeNoneComponent } from './demos/view-encapsulation/ve-none/ve-none.component';
import { FormComponent } from './demos/form/form.component';
import { ReactiveComponent } from './demos/form/reactive/reactive.component';
import { ReactiveFbComponent } from './demos/form/reactive-fb/reactive-fb.component';
import { TemplateDrivenComponent } from './demos/form/template-driven/template-driven.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { DirectiveComponent } from './demos/directive/directive.component';
import { NgDirectiveComponent } from './demos/directive/ng-directive/ng-directive.component';
import { CustomDirectiveComponent } from './demos/directive/custom-directive/custom-directive.component';
import { ListitemComponent } from './demos/directive/ng-directive/listitem/listitem.component';
import { MyhiddenDirective } from './demos/directive/custom-directive/myhidden.directive';
import { MyifDirective } from './demos/directive/custom-directive/myif.directive';
import { PipeComponent } from './demos/pipe/pipe.component';
import { CurrencyExchangePipe } from './demos/pipe/currency-exchange.pipe';
import { MyfilterPipe } from './demos/pipe/myfilter.pipe';
import { ComponentCommunicationComponent } from './demos/component-communication/component-communication.component';
import { CcParentComponent } from './demos/component-communication/cc-parent/cc-parent.component';
import { CcChildComponent } from './demos/component-communication/cc-child/cc-child.component';
import { CcAnotherChildComponent } from './demos/component-communication/cc-another-child/cc-another-child.component';
import { ObservableComponent } from './demos/observable/observable.component';
import { ProductsComponent } from './demos/observable/products/products.component';
import { FormObservableComponent } from './demos/observable/form-observable/form-observable.component';
import {HttpClientModule} from '@angular/common/http';
import { LoginComponent } from './demos/auth/login/login.component';
import { RegisterComponent } from './demos/auth/register/register.component';
import { LogoutComponent } from './demos/auth/logout/logout.component';
import {AppGuard} from './app.guard';

@NgModule({
  declarations: [
    AppComponent,
    LifeCycleComponent,
    LcPersonComponent,
    ChanageDetectionComponent,
    CdPersonComponent,
    PersonDetailComponent,
    ViewEncapsulationComponent,
    VeEmulatedComponent,
    VeNativeComponent,
    VeNoneComponent,
    FormComponent,
    ReactiveComponent,
    ReactiveFbComponent,
    TemplateDrivenComponent,
    DirectiveComponent,
    NgDirectiveComponent,
    CustomDirectiveComponent,
    ListitemComponent,
    MyhiddenDirective,
    MyifDirective,
    PipeComponent,
    CurrencyExchangePipe,
    MyfilterPipe,
    ComponentCommunicationComponent,
    CcParentComponent,
    CcChildComponent,
    CcAnotherChildComponent,
    ObservableComponent,
    ProductsComponent,
    FormObservableComponent,
    LoginComponent,
    RegisterComponent,
    LogoutComponent
  ],
  imports: [
    BrowserModule,
    RouterModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [AppGuard],
  bootstrap: [AppComponent]
})
export class AppModule { }
