import { Component, OnDestroy, ElementRef, ViewChild, AfterViewInit, NgZone, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as THREE from 'three';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrls: ['./hero.css']
})
export class Hero implements AfterViewInit, OnDestroy {
  @ViewChild('canvas3d') canvasRef!: ElementRef<HTMLCanvasElement>;

  typedText = '';
  private roles = ['.NET Full Stack Developer', 'Electronics Engineer', 'Analog and Digital Circuit Designer', 'AI / ML Explorer'];
  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private typingInterval: any;
  private animFrameId: any;
  private renderer!: THREE.WebGLRenderer;

  constructor(private zone: NgZone, private cdr: ChangeDetectorRef) {}

  ngAfterViewInit() {
    this.zone.runOutsideAngular(() => this.initThreeJS());
    setTimeout(() => this.startTyping(), 500);
  }

  ngOnDestroy() {
    clearTimeout(this.typingInterval);
    cancelAnimationFrame(this.animFrameId);
    this.renderer?.dispose();
  }

  private initThreeJS() {
    const canvas = this.canvasRef.nativeElement;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(1);

    const count = 800;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) positions[i] = (Math.random() - 0.5) * 20;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({ color: 0x6c63ff, size: 0.05, transparent: true, opacity: 0.6 });
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const torusGeo = new THREE.TorusGeometry(2, 0.4, 8, 40);
    const torusMat = new THREE.MeshBasicMaterial({ color: 0x6c63ff, wireframe: true, transparent: true, opacity: 0.12 });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    torus.position.set(5, 0, -3);
    scene.add(torus);

    const icoGeo = new THREE.IcosahedronGeometry(1.2, 0);
    const icoMat = new THREE.MeshBasicMaterial({ color: 0xff6584, wireframe: true, transparent: true, opacity: 0.15 });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    ico.position.set(-5, 1, -2);
    scene.add(ico);

    camera.position.z = 5;

    let lastTime = 0;
    const animate = (time: number) => {
      this.animFrameId = requestAnimationFrame(animate);
      if (time - lastTime < 32) return;
      lastTime = time;
      particles.rotation.y += 0.002;
      torus.rotation.x += 0.008;
      ico.rotation.y += 0.01;
      this.renderer.render(scene, camera);
    };
    requestAnimationFrame(animate);

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  private startTyping() {
    const current = this.roles[this.roleIndex];
    if (!this.isDeleting) {
      this.typedText = current.substring(0, ++this.charIndex);
      if (this.charIndex === current.length) {
        this.isDeleting = true;
        this.cdr.detectChanges();
        this.typingInterval = setTimeout(() => this.startTyping(), 900);
        return;
      }
    } else {
      this.typedText = current.substring(0, --this.charIndex);
      if (this.charIndex === 0) {
        this.isDeleting = false;
        this.roleIndex = (this.roleIndex + 1) % this.roles.length;
        this.cdr.detectChanges();
        this.typingInterval = setTimeout(() => this.startTyping(), 400);
        return;
      }
    }
    this.cdr.detectChanges();
    this.typingInterval = setTimeout(() => this.startTyping(), this.isDeleting ? 30 : 50);
  }

  scrollTo(id: string) {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
