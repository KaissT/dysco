import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConnectionComponent } from './connection/connection.component';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ChildListComponent } from './childs/child-list/child-list.component';
import { ChildEditComponent } from './childs/child-edit/child-edit.component';
import { ProgramsListComponent } from './programs/programs-list/programs-list.component';
import { GameMovementComponent } from "./games/game-movement/game-movement.component";
import { GamePageComponent } from './hand-track-game/game-page/game-page.component';
import { StatsPageComponent } from './stats/stats-page.component';
import { ProgramEditComponent } from './programs/programs-edit/programs-edit.component';
import {GameScoreScreenComponent} from "./games/game-score-screen/game-score-screen.component";



const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'connection', component: ConnectionComponent },
  { path: 'choose-child', component: ChildListComponent },
  { path: 'child-edit/:id', component: ChildEditComponent },
  { path: 'program-select/:id', component: ProgramsListComponent },
  { path: 'game-movement/:childId/:programId', component: GameMovementComponent },
  { path: 'game-score-screen', component: GameScoreScreenComponent },
  { path: 'game-bulle/:childId', component: GamePageComponent },
  { path: 'child-stat/:id', component: StatsPageComponent },
  { path: 'program-edit/:id', component: ProgramEditComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
