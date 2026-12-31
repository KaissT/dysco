import { Component, OnInit } from "@angular/core";
import { Program } from "../../models/program.model";
import { Movement } from "../../models/movement.model";
import { Disorder } from "../../models/disorder.model";
import { Router, ActivatedRoute } from "@angular/router";
import { ProgramService } from "../../services/program.service";
import { DisorderService } from "../../services/disorder.service";
import { Location } from '@angular/common';
import { ChildService } from "../../services/child.service";
import { Child } from "../../models/child.model";
import { BackStackService } from "src/app/services/backstack.service";

@Component({
  selector: 'app-program-edit',
  templateUrl: './programs-edit.component.html',
  styleUrls: ['./programs-edit.component.scss']
})

export class ProgramEditComponent implements OnInit {
  allPrograms: Program[] = [];
  allDisorders: Disorder[] = [];
  allMovements: Movement[] = [];
  currentProgram?: Program;
  addMode = false;
  showAddMovementModal = false;
  showAddDisorder = false;
  addDisorderValue = '';
  newMovementName = '';
  newMovementImage?: string;
  nameInputVerified: boolean = true;
  libraryMovements: Movement[] = [];

  activeChild: Child | null = null;

  constructor(
    private programService: ProgramService,
    private router: Router,
    private route: ActivatedRoute,
    private disorderService: DisorderService,
    private location: Location,
    private childService: ChildService,
    private backStackService: BackStackService
  ) { }

  private cloneProgram(program: Program): Program {
    return {
      ...program,
      targets: [...(program.targets ?? [])],
      movements: [...(program.movements ?? [])]
    };
  }

  ngOnInit(): void {
    this.disorderService.disorders$.subscribe((disorders: Disorder[]) => {
      this.allDisorders = disorders;
    });

    this.programService.programs$.subscribe((programs: Program[]) => {
      this.allPrograms = programs;
    });

    this.programService.movements$.subscribe((movements: Movement[]) => {
      this.allMovements = movements;
    });

    this.childService.activeChild$.subscribe((child: Child | null) => {
      this.activeChild = child;
    });



    const action: string | null = this.route.snapshot.paramMap.get('id');

    if (action === 'new') {
      this.currentProgram = {
        id: 0,
        name: '',
        image: '',
        targets: [],
        defaultTime: 5,
        movements: []
      };
      this.addMode = true;
    } else {
      this.addMode = false;
      const id: number = Number(action);

      this.programService.programs$.subscribe((programs: Program[]) => {
        console.log('programs emitted:', programs.length);
        if (!programs.length) return;
        this.allPrograms = programs;
        const programFromService = this.programService.getProgramWithId(id);
        console.log('found program:', JSON.stringify(programFromService));

        const raw = programFromService
          ? this.cloneProgram(programFromService)
          : { id: id, name: '', image: '', targets: [], defaultTime: 0, movements: [] };

        this.programService.movements$.subscribe((movements: Movement[]) => {
          console.log('movements emitted:', movements.length);
          console.log('raw.movements:', JSON.stringify(raw.movements));
          if (!movements.length) return;
          this.allMovements = movements;
          raw.movements = (raw.movements ?? [])
            .map((m: any) => typeof m === 'object' && m !== null ? m : movements.find(mv => mv.id === m))
            .filter((m: any): m is Movement => m !== undefined);
          console.log('mapped movements:', JSON.stringify(raw.movements));
          this.currentProgram = { ...raw };
        });

        this.disorderService.disorders$.subscribe((disorders: Disorder[]) => {
          this.allDisorders = disorders;
          raw.targets = (raw.targets ?? [])
            .map((t: any) => typeof t === 'object' && t !== null ? t : disorders.find(d => d.id === t))
            .filter((t: any): t is Disorder => t !== undefined);
          this.currentProgram = { ...raw };
        });
      });
    }
  }

  isTagSelected(disorder: Disorder): boolean {
    return this.currentProgram?.targets?.some(d => d.id === disorder.id) ?? false;
  }

  toggleDisorder(disorder: Disorder): void {
    if (!this.currentProgram) return;

    if (this.isTagSelected(disorder)) {
      this.currentProgram.targets = this.currentProgram.targets.filter(d => d.id !== disorder.id);
    } else {
      this.currentProgram.targets = [...this.currentProgram.targets, disorder];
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

  removeMovement(index: number): void {
    if (!this.currentProgram) return;
    this.currentProgram.movements ??= [];
    this.currentProgram.movements.splice(index, 1);
  }

  deleteMovementFromLibrary(event: MouseEvent, movement: Movement): void {
    event.stopPropagation();
    const confirmed = confirm(`Supprimer le mouvement "${movement.name}" ? Cette action est irréversible.`);
    if (!confirmed) return;
    if (movement.id && movement.id !== -1) {
      this.programService.deleteMovementBackend(movement.id);
      if (this.currentProgram && this.currentProgram.movements) {
        this.currentProgram.movements = this.currentProgram.movements.filter(m => m.id !== movement.id);
      }
    } else {
      alert("Ce mouvement ne peut pas être supprimé car il n'a pas d'identifiant valide.");
    }
  }

  onMovementNameInput(index: number, event: Event): void {
    if (!this.currentProgram) return;
    this.currentProgram.movements ??= [];

    const el = event.target as HTMLElement | null;
    const newName = (el?.innerText ?? '').trim();

    const movement = this.currentProgram.movements[index];
    if (!movement) return;

    movement.name = newName;
  }

  addMovementFromLibrary(movement: Movement): void {
    if (!this.currentProgram) return;
    this.currentProgram.movements ??= [];
    this.currentProgram.movements.push({ ...movement });
  }

  openAddMovementModal(): void {
    this.showAddMovementModal = true;
    this.newMovementName = '';
    this.newMovementImage = undefined;
  }

  closeAddMovementModal(): void {
    this.showAddMovementModal = false;
    this.newMovementName = '';
    this.newMovementImage = undefined;
  }

  confirmAddMovement(): void {
    if (!this.newMovementName.trim()) {
      alert('Veuillez entrer un nom pour le mouvement');
      return;
    }
    if (!this.currentProgram) return;
    if (!this.currentProgram.movements) {
      this.currentProgram.movements = [];
    }

    const newMovement: Movement = {
      id: -1,
      name: this.newMovementName,
      image: this.newMovementImage
    };

    this.programService.addMovement(newMovement, (createdMovement: Movement) => {
      if (!this.currentProgram) return;
      this.currentProgram.movements = this.currentProgram.movements ?? [];
      this.currentProgram.movements.push(createdMovement);
    });
    this.closeAddMovementModal();
  }

  onCoverImageChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (this.currentProgram && e.target) {
          this.currentProgram.image = e.target.result as string;
        }
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  onMovementImageChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target) {
          this.newMovementImage = e.target.result as string;
        }
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  verifyInputs(): void {
    this.nameInputVerified = this.currentProgram?.name.trim() != '';
    if (!this.currentProgram && this.addMode == false)
      this.nameInputVerified = false;
  }


  onSaveButton(): void {
    this.verifyInputs();
    if (this.nameInputVerified) {
      this.onSave();
    }
  }

  onSave(): void {
    this.addDisorder();
    if (!this.currentProgram) {
      return;
    }

    const finalizeSave = (program: Program) => {
      if (this.activeChild !== null) {
        this.activeChild.programs?.push(program);
        this.childService.updateChild(this.activeChild.id, this.activeChild);
      }
    };

    if (this.addMode) {
      this.programService.addProgram(this.currentProgram, (created) => finalizeSave(created));
    } else {
      this.programService.updateProgram(this.currentProgram);
    }

    
    if(this.backStackService.canGoBack()) {
      this.backStackService.back();
    }
  }
}
