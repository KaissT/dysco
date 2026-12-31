  import { AfterViewInit, Component, ElementRef, ViewChild, OnDestroy, Output, EventEmitter, Input, OnChanges } from '@angular/core';
  import { Hands, Results } from '@mediapipe/hands';
  import { Camera } from '@mediapipe/camera_utils';
  import { drawConnectors, drawLandmarks } from '@mediapipe/drawing_utils';
  import { SimpleChanges } from '@angular/core';

  @Component({
    selector: 'app-hand-track-game',
    templateUrl: './hand-track-game.component.html',
    styleUrls: ['./hand-track-game.component.scss']
  })
  export class HandTrackGameComponent implements AfterViewInit, OnDestroy, OnChanges {
    @ViewChild('webcam') webcam!: ElementRef<HTMLVideoElement>;
    @ViewChild('outputCanvas') outputCanvas!: ElementRef<HTMLCanvasElement>;
    @Input() timeLeft: number | null = null;
    @Input() start: boolean = false;
    @Input() bubbleRadius: number = 50;
    @Input() bubbleSpeed: number = 5;
    @Input() nbFinger: number = 3;
    @Input() gameMode: 'classic' | 'bounce' = 'classic';
    @Output() scoreChange: EventEmitter<number> = new EventEmitter<number>();
    @Output() nbBubbles: EventEmitter<number> = new EventEmitter<number>();
    @Output() cameraLoaded: EventEmitter<void> = new EventEmitter<void>();

    countBubbles: number = 0;

    status = "Initialisation..."
    score = 0;
    private hand!: Hands;
    private camera!: Camera;
    private bubbles: { x: number, y: number, radius: number, speed: number, vx?: number, vy?: number }[] = [];
    private bubbleInterval: any;
    private bubbleImg = new Image();

    ngAfterViewInit(): void {
      this.bubbleImg.src = 'assets/exercices/bulle.png';
      this.initMediaPipe();
    }

    getVisibleBounds(canvas: HTMLCanvasElement) {
      const C_w = canvas.clientWidth;
      const C_h = canvas.clientHeight;
      const I_w = canvas.width;
      const I_h = canvas.height;

      if (C_w === 0 || C_h === 0) return { minX: 0, maxX: I_w, minY: 0, maxY: I_h };

      const C_ar = C_w / C_h;
      const I_ar = I_w / I_h;

      let minX = 0, maxX = I_w;
      let minY = 0, maxY = I_h;

      if (I_ar > C_ar) {
        const visibleWidth = C_w * I_h / C_h;
        const offsetX = (I_w - visibleWidth) / 2;
        minX = offsetX;
        maxX = offsetX + visibleWidth;
      } else {
        const visibleHeight = C_h * I_w / C_w;
        const offsetY = (I_h - visibleHeight) / 2;
        minY = offsetY;
        maxY = offsetY + visibleHeight;
      }

      return { minX, maxX, minY, maxY };
    }

    spawnBubble(): void {
      this.countBubbles++;

      const canvas = this.outputCanvas?.nativeElement;
      if (!canvas || canvas.width === 0) return;

      const bounds = this.getVisibleBounds(canvas);

      if (this.gameMode === 'bounce') {
        if (this.bubbles.length > 0) return;

        const side = Math.floor(Math.random() * 4);
        let x, y, vx, vy;
        const angle = (Math.random() * Math.PI / 2) + Math.PI / 4; // Entre 45 et 135 degrés

        switch (side) {
          case 0: // Top
            x = Math.random() * (bounds.maxX - bounds.minX - 2 * this.bubbleRadius) + bounds.minX + this.bubbleRadius;
            y = bounds.minY - this.bubbleRadius;
            vx = Math.cos(angle) * this.bubbleSpeed;
            vy = Math.abs(Math.sin(angle) * this.bubbleSpeed);
            break;
          case 1: // Right
            x = bounds.maxX + this.bubbleRadius;
            y = Math.random() * (bounds.maxY - bounds.minY - 2 * this.bubbleRadius) + bounds.minY + this.bubbleRadius;
            vx = -Math.abs(Math.cos(angle) * this.bubbleSpeed);
            vy = Math.sin(angle) * this.bubbleSpeed;
            break;
          case 2: // Bottom
            x = Math.random() * (bounds.maxX - bounds.minX - 2 * this.bubbleRadius) + bounds.minX + this.bubbleRadius;
            y = bounds.maxY + this.bubbleRadius;
            vx = Math.cos(angle) * this.bubbleSpeed;
            vy = -Math.abs(Math.sin(angle) * this.bubbleSpeed);
            break;
          case 3: // Left
          default:
            x = bounds.minX - this.bubbleRadius;
            y = Math.random() * (bounds.maxY - bounds.minY - 2 * this.bubbleRadius) + bounds.minY + this.bubbleRadius;
            vx = Math.abs(Math.cos(angle) * this.bubbleSpeed);
            vy = Math.sin(angle) * this.bubbleSpeed;
            break;
        }

        this.bubbles.push({
          x: x,
          y: y,
          radius: this.bubbleRadius,
          speed: this.bubbleSpeed,
          vx: vx,
          vy: vy
        });
      } else {
        this.bubbles.push({
          x: Math.random() * (bounds.maxX - bounds.minX - 60) + bounds.minX + 30,
          y: bounds.maxY + 50,
          radius: this.bubbleRadius,
          speed: this.bubbleSpeed
        });
      }
    }

    initMediaPipe(): void {
      this.hand = new Hands({
        locateFile: (file) => {
          return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
        }
      });
      this.hand.setOptions({
        maxNumHands: 2,
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.7
      });

      this.hand.onResults((results) => {
        if (this.status === "Initialisation...") {
          this.status = "Prêt (En attente de détection)";
        }
        return this.draw(results);
      });

      this.camera = new Camera(this.webcam.nativeElement, {
        onFrame: async () => {
          await this.hand.send({ image: this.webcam.nativeElement });
        },
        width: 1280,
        height: 720
      });
      this.camera.start().then(() => {
      }).catch((err) => {
        this.status = "Erreur caméra: " + err;
        console.error(err);
      });
    }

    draw(results: Results) {
      if (!results) return;
      const canvas: HTMLCanvasElement = this.outputCanvas.nativeElement;
      const ctx: CanvasRenderingContext2D | null = canvas.getContext('2d');

      if (canvas.width !== canvas.clientWidth) {
    // Preserve original video aspect ratio; set canvas resolution to source image size if available
    canvas.width = results.image?.width || canvas.clientWidth;
    canvas.height = results.image?.height || canvas.clientHeight;
  }
      const connections: [number, number][] = [
        // Thumb
        [0, 1], [1, 2], [2, 3], [3, 4],
        // Index finger
        [0, 5], [5, 6], [6, 7], [7, 8],
        // Middle finger
        [0, 9], [9, 10], [10, 11], [11, 12],
        // Ring finger
        [0, 13], [13, 14], [14, 15], [15, 16],
        // Pinky
        [0, 17], [17, 18], [18, 19], [19, 20],
        // Palm
        [0, 5], [5, 9], [9, 13], [13, 17]
      ];
      if (!ctx) return;
      ctx.save();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (results.image) {
        ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height);
        this.cameraLoaded.emit();
      }

      const bounds = this.getVisibleBounds(canvas);

      // Gérer les bulles
      for (let i = this.bubbles.length - 1; i >= 0; i--) {
        const b = this.bubbles[i];

        if (this.gameMode === 'bounce' && b.vx !== undefined && b.vy !== undefined) {
          b.x += b.vx;
          b.y += b.vy;

          // Rebondir sur les murs
          if (b.x - b.radius < bounds.minX) {
            b.x = bounds.minX + b.radius;
            b.vx = -b.vx;
          } else if (b.x + b.radius > bounds.maxX) {
            b.x = bounds.maxX - b.radius;
            b.vx = -b.vx;
          }

          if (b.y - b.radius < bounds.minY) {
            b.y = bounds.minY + b.radius;
            b.vy = -b.vy;
          } else if (b.y + b.radius > bounds.maxY) {
            b.y = bounds.maxY - b.radius;
            b.vy = -b.vy;
          }
        } else {
          b.y -= b.speed;
          // Supprimer si sortie de l'écran (classic mode)
          if (b.y + b.radius < bounds.minY) {
            this.bubbles.splice(i, 1);
            continue;
          }
        }

        // Dessiner la bulle
        ctx.drawImage(this.bubbleImg, b.x - b.radius, b.y - b.radius, b.radius * 2, b.radius * 2);
      }
      canvas.setAttribute('data-bubbles', JSON.stringify(
        this.bubbles.map(b => ({ x: b.x, y: b.y, radius: b.radius }))
      ));

      if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        this.status = `${results.multiHandLandmarks.length} main(s) détectée(s)`;

        for (const landmark of results.multiHandLandmarks) {
          drawConnectors(ctx, landmark, connections, { color: '#00FF00', lineWidth: 5 });
          drawLandmarks(ctx, landmark, { color: '#FF0000', lineWidth: 2, radius: 4 });

          // Détection de collision (Index : landmark 8)
          let targetFingers: number[] = [];
          if (this.nbFinger === 4) {
            targetFingers = [4, 8, 12];
          } else if (this.nbFinger === 1) {
            targetFingers = [8];
          } else if (this.nbFinger === 3) {
            targetFingers = [4, 12];
          } else if (this.nbFinger === 2) {
            targetFingers = [4, 8];
          } else {
            targetFingers = [4, 8, 12, 16, 20];
          }
          for (let i = this.bubbles.length - 1; i >= 0; i--) {
            const b = this.bubbles[i];
            let allFingersTouching: Boolean = true;

            for (const finger of targetFingers) {
              const fingerTip = landmark[finger];
              const fx = fingerTip.x * canvas.width;
              const fy = fingerTip.y * canvas.height;
              const dist = Math.hypot(b.x - fx, b.y - fy);
              if (dist >= b.radius) {
                allFingersTouching = false;
                break;
              }
            }
            if (allFingersTouching) {
              this.score += 10;
              this.changeScore();
              this.bubbles.splice(i, 1);
            }

          }
        }
      } else if (this.status !== "Initialisation...") {
        this.status = "Recherche de mains...";
      }
      ctx.restore();
    }

    ngOnDestroy(): void {
      clearInterval(this.bubbleInterval);
      this.camera.stop();
      this.hand.close();
    }

    changeScore(): void {
      this.scoreChange.emit(this.score);
    }

    ngOnChanges(changes: SimpleChanges): void {
      if (changes['start']) {
        if (this.start) {
          this.status = "Jeu en cours...";
          this.score = 0;
          this.changeScore();
          if (this.bubbleInterval) clearInterval(this.bubbleInterval);

          this.bubbleInterval = setInterval(() => {
            this.spawnBubble();
          }, 1000);

        } else {
          this.status = "Fin du jeu";
          this.bubbles = [];
          this.nbBubbles.emit(this.countBubbles);
          this.countBubbles = 0;

          if (this.bubbleInterval) {
            clearInterval(this.bubbleInterval);
            this.bubbleInterval = null;
          }
        }
      }
    }
  }
