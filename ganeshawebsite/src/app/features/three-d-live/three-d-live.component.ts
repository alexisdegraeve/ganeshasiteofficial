import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, ViewChild, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { PageHeaderComponent } from 'src/app/shared/ui/page-header/page-header.component';
import { ButtonComponent } from 'src/app/shared/ui/button/button.component';

// 3D Live — three.js chargé dynamiquement (aucun poids au démarrage).
// Remplacez simplement les URL ci-dessous par vos propres .glb Blender.
interface LiveModel { name: string; url: string; }

@Component({
  selector: 'app-three-d-live',
  standalone: true,
  imports: [CommonModule, TranslateModule, PageHeaderComponent, ButtonComponent],
  templateUrl: './three-d-live.component.html',
  styleUrl: './three-d-live.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThreeDLiveComponent implements OnDestroy {
  @ViewChild('viewer', { static: true }) viewer!: ElementRef<HTMLDivElement>;

  readonly models: LiveModel[] = [
    { name: 'San Goku', url: 'assets/img/3d/meshes/goku.glb' },
    { name: 'Gaultier - Divine', url: 'assets/img/3d/meshes/gaultier_divine.glb' },
    { name: 'Gaultier - Le Male', url: 'assets/img/3d/meshes/gaultier_le_male.glb' },
    { name: 'Duck', url: 'assets/img/3d/meshes/Duck.glb' },
    { name: 'Damaged Helmet', url: 'assets/img/3d/meshes/DamagedHelmet.glb' },
    { name: 'Robot Expressive', url: 'assets/img/3d/meshes/RobotExpressive.glb' },
  ];

  readonly index = signal(0);
  readonly loading = signal(true);
  readonly error = signal(false);
  readonly current = computed(() => this.models[this.index()]);

  private three: any;
  private renderer: any;
  private scene: any;
  private camera: any;
  private controls: any;
  private object: any;
  private raf = 0;
  private ro: ResizeObserver | undefined;
  private destroyed = false;

  async ngAfterViewInit(): Promise<void> {
    try {
      const THREE = await import('three');
      const { OrbitControls } = await import('three/addons/controls/OrbitControls.js');
      const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
      if (this.destroyed) return;
      this.three = THREE;

      const host = this.viewer.nativeElement;
      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.renderer.setSize(host.clientWidth, host.clientHeight);
      host.appendChild(this.renderer.domElement);

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(45, host.clientWidth / host.clientHeight, 0.1, 100);
      this.camera.position.set(2.4, 1.6, 3.2);

      this.scene.add(new THREE.AmbientLight(0xffffff, 1.1));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(3, 5, 4);
      this.scene.add(key);

      this.controls = new OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = true;
      this.controls.autoRotate = true;
      this.controls.autoRotateSpeed = 1.6;
      this.controls.minDistance = 1.2;
      this.controls.maxDistance = 10;

      this.ro = new ResizeObserver(() => this.fit());
      this.ro.observe(host);

      const loop = () => {
        if (this.destroyed) return;
        this.controls?.update();
        this.renderer?.render(this.scene, this.camera);
        this.raf = requestAnimationFrame(loop);
      };
      loop();

      this.loader = new GLTFLoader();
      await this.loadModel(0);
    } catch {
      if (!this.destroyed) { this.error.set(true); this.loading.set(false); }
    }
  }

  private loader: any;

  private async loadModel(i: number): Promise<void> {
    this.loading.set(true);
    this.error.set(false);
    try {
      const gltf = await this.loader.loadAsync(this.models[i].url);
      if (this.destroyed) return;
      this.disposeObject();
      this.object = gltf.scene;
      this.scene.add(this.object);

      const box = new this.three.Box3().setFromObject(this.object);
      const center = box.getCenter(new this.three.Vector3());
      const size = box.getSize(new this.three.Vector3()).length() || 1;
      this.object.position.sub(center);
      this.controls.target.set(0, 0, 0);
      const dist = (size / 2) * 2.6;
      this.camera.position.set(dist * 0.7, dist * 0.45, dist * 0.85);
      this.camera.lookAt(0, 0, 0);
    } catch {
      if (!this.destroyed) this.error.set(true);
    } finally {
      if (!this.destroyed) this.loading.set(false);
    }
  }

  private fit(): void {
    const host = this.viewer?.nativeElement;
    if (!host || !this.renderer) return;
    this.renderer.setSize(host.clientWidth, host.clientHeight);
    this.camera.aspect = host.clientWidth / host.clientHeight;
    this.camera.updateProjectionMatrix();
  }

  private disposeObject(): void {
    if (!this.object) return;
    this.object.traverse((node: any) => {
      node.geometry?.dispose();
      const mats = Array.isArray(node.material) ? node.material : [node.material];
      mats.forEach((m: any) => { m?.map?.dispose(); m?.dispose?.(); });
    });
    this.scene.remove(this.object);
    this.object = undefined;
  }

  prev(): void { this.go(-1); }
  next(): void { this.go(1); }

  private go(delta: number): void {
    const n = this.models.length;
    this.index.update(v => (v + delta + n) % n);
    void this.loadModel(this.index());
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    cancelAnimationFrame(this.raf);
    this.ro?.disconnect();
    this.disposeObject();
    this.controls?.dispose();
    this.renderer?.dispose();
    this.renderer?.domElement?.remove();
  }
}
