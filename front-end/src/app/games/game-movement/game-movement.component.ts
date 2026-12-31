import {Component, OnInit, Output, ViewChild} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {ProgramService} from "../../services/program.service";
import {Program} from "../../models/program.model";
import {ChildService} from "../../services/child.service";
import {Child} from "../../models/child.model";
import {GameMovementCameraComponent} from "../game-movement-camera/game-movement-camera.component";
import { GameSessionService } from "../../services/game-session.service";

@Component({
  selector: 'app-game-movement',
  templateUrl: './game-movement.component.html',
  styleUrl: './game-movement.component.scss'
})
export class GameMovementComponent implements OnInit {
  @ViewChild('cameraComponent') camera!: GameMovementCameraComponent;

  childId: string | null = null;
  programId: string | null = null;
  currentProgram: Program | undefined;
  currentChild: Child | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private childService: ChildService,
    private programService: ProgramService,
    private gameSessionService: GameSessionService
  ) { }

  ngOnInit(): void {
    if (window.history.state.navigationId === 1) {
      console.log("Rafraîchissement détecté, retour à l'accueil !");
      this.router.navigate(['/']);
      return;
    }

    // Récupère "enfant-1"
    const childParam = this.route.snapshot.paramMap.get('childId');
    console.log("ChildParam : " ,childParam);
    // Récupère "programme-2"
    const programParam = this.route.snapshot.paramMap.get('programId');

    if (childParam && programParam) {
      // On remplace le texte pour ne garder que le chiffre, et on le convertit en nombre
      const realChildId = parseInt(childParam.replace('child-', ''), 10);
      console.log("ChildId : " ,realChildId );
      const realProgramId = parseInt(programParam.replace('program-', ''), 10);

      this.currentChild = this.childService.getChildWithId(realChildId);
      this.currentProgram = this.programService.getProgramWithId(realProgramId);
    }
  }


  ngAfterViewInit() {
    setTimeout(() => {
      const element = document.getElementById('gamecontent');
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start' // Aligne le haut de l'élément avec le haut de l'écran
        });
      }
    }, 30);
  }

  handleTimerEnd() {
    if (this.camera) {
      const photoBase64 = this.camera.takeSnapshot(); // On déclenche la photo

      if (photoBase64) {
        this.gameSessionService.addPhoto(photoBase64);
        console.log("Image sauvegardée.");
      }
    }
  }

  handlePhotoRequested() {
    if (this.camera) {
      const photoBase64 = this.camera.takeSnapshot(); // On déclenche la photo

      if (photoBase64) {
        this.gameSessionService.addPhoto(photoBase64);
        console.log("Photo prise par le bouton - Image sauvegardée.");
      }
    }
  }


}
