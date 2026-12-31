import {Component, ElementRef, OnDestroy, OnInit, ViewChild} from '@angular/core';

@Component({
  selector: 'app-game-movement-camera',
  templateUrl: './game-movement-camera.component.html',
  styleUrl: './game-movement-camera.component.scss'
})

export class GameMovementCameraComponent implements OnInit, OnDestroy {
  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;
  mediaStream : MediaStream | null = null;
  public capturedImage: string | null = null;
  public isFlashing: boolean = false;

  async startCamera() {
    this.capturedImage = null;

    try {
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false
      });

      if (this.videoElement && this.videoElement.nativeElement) {
        this.videoElement.nativeElement.srcObject = this.mediaStream;
      }
    } catch (error) {
      console.error('Impossible d\'accéder à la caméra:', error);
      alert("Veuillez autoriser l'accès à la caméra pour utiliser cette fonctionnalité.");
    }
  }
  takeSnapshot(): string | null {
    this.isFlashing = true;

    setTimeout(() => {
      this.isFlashing = false;
    }, 300);

    if (!this.videoElement?.nativeElement) return null;

    const video = this.videoElement.nativeElement;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');

    if (context) {
      context.translate(canvas.width, 0);
      context.scale(-1, 1);
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      this.capturedImage = canvas.toDataURL('image/png');
      return this.capturedImage;
    }
    return null;
  }
  stopCamera() {
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach(track => track.stop());
      this.mediaStream = null;
    }
  }

  ngOnInit() {
    this.startCamera();
  }
  ngOnDestroy() {
    this.stopCamera();
  }

}
