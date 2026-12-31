import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { ConnectionComponent } from './connection/connection.component';
import { ChildListComponent } from './childs/child-list/child-list.component';
import { ChildComponent } from './childs/child/child.component';
import { ChildEditComponent } from './childs/child-edit/child-edit.component';
import { ProgramsListComponent } from './programs/programs-list/programs-list.component';
import { ProgramsComponent } from './programs/programs/programs.component';
import { GameMovementComponent } from "./games/game-movement/game-movement.component";
import { GameMovementScoringComponent } from "./games/game-movement-scoring/game-movement-scoring.component";
import {GameFeedbackComponent} from "./games/game-feedback/game-feedback.component";
import { DisorderComponent } from './disorder/disorder.component';
import { HandTrackGameComponent } from './hand-track-game/hand-track-game.component';
import { GamePageComponent } from './hand-track-game/game-page/game-page.component';
import { StatsChartComponent } from './stats/stats-chart/stats-chart.component';
import { StatsPageComponent } from './stats/stats-page.component';
import { ProgramEditComponent } from './programs/programs-edit/programs-edit.component';
import {GameScoreScreenComponent} from "./games/game-score-screen/game-score-screen.component";
import {GameMovementCameraComponent} from "./games/game-movement-camera/game-movement-camera.component";
import { HttpClientModule } from '@angular/common/http';
import { HomeComponent } from './home/home.component';
import { HeroComponent } from './hero/hero.component';
import { FooterComponent } from './footer/footer.component';
import { ButtonComponent } from './button/button.component';
import { RoleCardComponent } from './role-card/role-card.component';
import { AboutComponent } from './about/about.component';
import { InfoCardComponent } from './info-card/info-card.component';
import { ProfileCardComponent } from './profile-card/profile-card.component';

import { ProgramsDrawerListComponent } from './programs/programs-drawer/programs-drawer-list/programs-drawer-list.component';
import { ProgramsDrawerItemComponent } from './programs/programs-drawer/programs-drawer-item/programs-drawer-item.component';

import { StatsProgramItemComponent } from './stats/stats-program-item/stats-program-item.component';

import { GameDetailComponent } from './stats/game-detail/game-detail-component';
import {TitleComponent} from "./title/title.component";


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    ConnectionComponent,
    ChildListComponent,
    ChildComponent,
    ChildEditComponent,
    ProgramsListComponent,
    ProgramsComponent,
    GameMovementComponent,
    GameMovementScoringComponent,
    GameFeedbackComponent,
    DisorderComponent,
    GameMovementScoringComponent,
    HandTrackGameComponent,
    GamePageComponent,
    StatsChartComponent,
    StatsPageComponent,
    ProgramEditComponent,
    GameScoreScreenComponent,
    GameMovementCameraComponent,
    HomeComponent,
    HeroComponent,
    FooterComponent,
    ButtonComponent,
    RoleCardComponent,
    AboutComponent,
    InfoCardComponent,
    ProfileCardComponent,
    ProgramsDrawerListComponent,
    ProgramsDrawerItemComponent,
    StatsProgramItemComponent,
    GameDetailComponent,
    TitleComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
