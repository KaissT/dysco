import { E2EComponentFixture } from "e2e/e2e-component.fixture";

export class AppFixture extends E2EComponentFixture {

  getButton(name: string) {
    return this.page.getByRole('button', { name });
  }

  getButtonByDivAndButtonTitle(divName : string, buttonName: string) {
    return this.page.getByText(divName)
      .locator('..')
      .getByRole('button', { name: buttonName });
  }


  async imposeRandom() {
    await this.page.addInitScript(() => {
      let s = 6767;
      Math.random = (): number => {
        let t = (s += 0x6D2B79F5);
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    });
  }


  async setupFakeCamera() {
    await this.page.addInitScript(() => {
      navigator.mediaDevices.getUserMedia = async () => {
        const video = document.createElement('video');
        video.src =`assets/mock-static.mp4`;
        video.loop = true;
        video.muted = true;


        await new Promise<void>((resolve) => {
          video.oncanplay = () => resolve();
          video.load();
        });

        await video.play();
        const canvas = document.createElement('canvas');
        canvas.width = 1280;
        canvas.height = 720;
        const ctx = canvas.getContext('2d')!;

        setInterval(() => {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        }, 33);

        return canvas.captureStream(30);
      };
    });
  }

}
