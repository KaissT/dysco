import { Component, OnInit, OnDestroy } from "@angular/core";
import { Subscription } from "rxjs";
import { Program } from "../../models/program.model";
import { Child } from "../../models/child.model"
import { Router, ActivatedRoute } from "@angular/router";
import { Disorder } from "../../models/disorder.model";
import { ChildService } from "../../services/child.service";
import { ProgramService } from "../../services/program.service";
import { DisorderService } from "../../services/disorder.service";
import { GENERAL_DISORDER } from "src/app/mocks/disorder.mock";


@Component({
  selector: 'app-child-edit',
  templateUrl: './child-edit.component.html',
  styleUrls: ['./child-edit.component.scss']
})
export class ChildEditComponent implements OnInit, OnDestroy {
  programs: Program[] = [];
  currentChild?: Child;
  bubbles?: Program;
  disorders: Disorder[] = [];
  allDisorders: Disorder[] = [];
  showAddDisorder = false;
  addDisorderValue = '';
  firstName = '';
  pseudo = '';
  timePerExerciceStr = '';
  addMode = false;
  nameInputVerified = true;
  usernameInputVerified = true;
  isDrawerOpen = false;
  private childrenSub?: Subscription;
  photoPreview?: string;

  constructor(
    public programService: ProgramService,
    private router: Router,
    private childService: ChildService,
    private route: ActivatedRoute,
    private disorderService: DisorderService,
  ) { }


  ngOnInit(): void {
    this.disorderService.visibleDisorders$.subscribe((disorders: Disorder[]) => {
      this.allDisorders = disorders;
    });

    this.disorders.push(GENERAL_DISORDER);

    const action: string | null = this.route.snapshot.paramMap.get('id');
    if (action == 'new') {
      this.childService.setActiveChild(null);
      this.bubbles = this.programService.getProgramWithId(1);
      if(this.bubbles != undefined){
        this.programs.push(this.bubbles);
      }
      this.currentChild = undefined;
      this.timePerExerciceStr = '15';
      this.addMode = true;
    }
    else {
      this.addMode = false;
      const id: number = Number(action);

      this.childrenSub = this.childService.children$.subscribe(() => {
        this.currentChild = this.childService.getChildWithId(id);

        if (this.currentChild) {
          this.firstName = this.currentChild.firstName;
          this.pseudo = this.currentChild.pseudo;

          this.timePerExerciceStr = String(this.currentChild.timePerExercice ?? '');

          this.programs = this.currentChild.programs ?? [];

          this.childService.setActiveChild(this.currentChild ?? null);
        }
      });
    }
  }

  ngOnDestroy(): void {
    if (this.childrenSub) {
      this.childrenSub.unsubscribe();
    }
  }

  isSelected(disorder: Disorder): boolean {
    return this.disorders.some(d => d.id === disorder.id);
  }

  onProgramSelected(program: Program): void {
    if (!this.currentChild?.id) {
      console.error("Aucun enfant selectionné");
      return;
    }

    if (program.id === 1) {
      this.router.navigate(['game-bulle', this.currentChild.id]);
    } else {
      this.router.navigate(['/game-movement', this.currentChild.id, program.id]);
    }
  }

  verifyInputs(): void {
    if (this.addMode == true) {
      this.usernameInputVerified = this.pseudo != '';
      this.nameInputVerified = this.firstName != '';
    }
    else if (!this.currentChild) {
      this.usernameInputVerified = false;
      this.nameInputVerified = false;
    }
  }

  onSave(): void {
    this.addDisorder();
    const timePerExerciceParsed = this.timePerExerciceStr.trim() === '' ? undefined : Number(this.timePerExerciceStr);

    if (this.addMode) {
      if (this.firstName == '' || this.pseudo == '') return;
      const newChild: Child = {
        firstName: this.firstName,
        pseudo: this.pseudo,
        disorders: this.disorders.map(d => d.id),
        timePerExercice: timePerExerciceParsed,
        id: 0,
        programs: this.programs,
        photo: this.photoPreview
      }
      this.childService.addChild(newChild, (createdChild) => {
        this.childService.setActiveChild(createdChild);
        this.currentChild = createdChild;
        this.addMode = false;
      });
      return;
    }
    else {
      if (!this.currentChild) return;
      const updatedChild: Child = {
        ...this.currentChild,
        firstName: this.firstName,
        pseudo: this.pseudo,
        disorders: this.disorders.map(d => d.id),
        timePerExercice: timePerExerciceParsed !== undefined ? timePerExerciceParsed : this.currentChild.timePerExercice,
        programs: this.programs,
        photo: this.photoPreview ?? this.currentChild.photo
      };
      this.currentChild = updatedChild;
      this.childService.updateChild(updatedChild.id, updatedChild);
      return;
    }
  }

  onAddDisorderClick(): void {
    this.showAddDisorder = true;
  }

  addDisorder(): void {
    const disorderName = this.addDisorderValue.trim();
    if (disorderName === '') return;

    this.disorderService.addDisorder(disorderName);
    this.addDisorderValue = '';
    this.showAddDisorder = false;
  }

  onClickSave(): void {
    this.verifyInputs();
    if (this.usernameInputVerified && this.nameInputVerified) {
      this.onSave();
      this.router.navigate(['choose-child']);
    }
  }

  onEnterDisorder(): void {
    this.addDisorder();
  }

  onAddPgm(): void {
    this.verifyInputs();
    if (this.nameInputVerified && this.usernameInputVerified) {
      this.onSave();
      this.isDrawerOpen = true;
    }
  }

  giveProgram(): void { }

  getProgramList(programs: Program[]) {
    this.programs = programs;
    this.onSave();
  }

  onProgramRemoved(program: Program): void {
    this.programs = this.programs.filter(p => p.id !== program.id);
    if (this.currentChild) {
      this.childService.updateChild(this.currentChild.id, {
        ...this.currentChild,
        programs: this.programs
      });
    }
  }

  onFileSelected(event: Event): void {
    const inputElement = event.target as HTMLInputElement;

    if (inputElement.files && inputElement.files.length > 0) {
      const file = inputElement.files[0];

      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.photoPreview = e.target.result;

        if (this.currentChild) {
          this.currentChild.photo = e.target.result;
        }
      };
      reader.readAsDataURL(file);
    }
  }

}
