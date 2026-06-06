import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Education } from './components/education/education';
import { Experience } from './components/experience/experience';
import { Projects } from './components/projects/projects';
import { Skills } from './components/skills/skills';
import { Achievements } from './components/achievements/achievements';
import { Contact } from './components/contact/contact';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Navbar, Hero, About, Education, Experience, Projects, Skills, Achievements, Contact],
  template: `
    <app-navbar [isDark]="isDark" (toggleTheme)="toggleTheme()"></app-navbar>
    <main>
      <app-hero></app-hero>
      <div class="section-divider"><div class="divider-inner"><span class="divider-dot"></span><span class="divider-line"></span><span class="divider-icon">◈</span><span class="divider-line"></span><span class="divider-dot"></span></div></div>
      <app-about></app-about>
      <div class="section-divider"><div class="divider-inner"><span class="divider-dot"></span><span class="divider-line"></span><span class="divider-icon">◈</span><span class="divider-line"></span><span class="divider-dot"></span></div></div>
      <app-education></app-education>
      <div class="section-divider"><div class="divider-inner"><span class="divider-dot"></span><span class="divider-line"></span><span class="divider-icon">◈</span><span class="divider-line"></span><span class="divider-dot"></span></div></div>
      <app-experience></app-experience>
      <div class="section-divider"><div class="divider-inner"><span class="divider-dot"></span><span class="divider-line"></span><span class="divider-icon">◈</span><span class="divider-line"></span><span class="divider-dot"></span></div></div>
      <app-projects></app-projects>
      <div class="section-divider"><div class="divider-inner"><span class="divider-dot"></span><span class="divider-line"></span><span class="divider-icon">◈</span><span class="divider-line"></span><span class="divider-dot"></span></div></div>
      <app-skills></app-skills>
      <div class="section-divider"><div class="divider-inner"><span class="divider-dot"></span><span class="divider-line"></span><span class="divider-icon">◈</span><span class="divider-line"></span><span class="divider-dot"></span></div></div>
      <app-achievements></app-achievements>
      <div class="section-divider"><div class="divider-inner"><span class="divider-dot"></span><span class="divider-line"></span><span class="divider-icon">◈</span><span class="divider-line"></span><span class="divider-dot"></span></div></div>
      <app-contact></app-contact>
    </main>
    <footer>
      <div class="container">
        <p>© 2025 Jayasoorya V. Crafted with Angular</p>
      </div>
    </footer>
  `,
  styles: [`
    footer {
      background: var(--bg-secondary);
      border-top: 1px solid var(--border-light);
      padding: 24px 0;
      text-align: center;
      color: var(--text-muted);
      font-size: 0.9rem;
    }
  `]
})
export class App implements OnInit {
  isDark = true;

  ngOnInit() {
    const saved = localStorage.getItem('theme');
    this.isDark = saved !== 'light';
    this.applyTheme();
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme() {
    document.body.classList.toggle('light-mode', !this.isDark);
  }
}
