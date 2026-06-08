import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrls: ['./skills.css']
})
export class Skills {
  skillGroups = [
    {
      category: 'Programming Languages',
      icon: '💻',
      color: '#6c63ff',
      skills: [
        { name: '.NET', level: 80 },
        { name: 'Angular (TS)', level: 75 },
        { name: 'Gen AI', level: 81 },
        { name: 'VLSI', level: 70 },
        { name: 'Embedded C', level: 70 },
        { name: 'Entity Framework', level: 81 },

      ]
    },
    {
      category: 'Tools & Software',
      icon: '🔧',
      color: '#6c63ff',
      skills: [
        { name: 'Visual Studio Code', level: 75 },
        { name: 'Azure SandBox', level: 75 },
        { name: 'Angular IDE', level: 80 },
        { name: 'KiCad', level: 80 },
        { name: 'Arduino IDE', level: 85 },
        { name: 'LTSpice', level: 75 },

      ]
    },
    {
      category: 'Cloud & Platforms',
      icon: '☁️',
      color: '#6c63ff',
      skills: [
        { name: 'Azure Fundamentals', level: 85 },
        { name: 'Azure AI Services', level: 80 },
        { name: '.NET Framework', level: 70 },
        { name: 'Git / GitHub', level: 75 },
        { name: 'Microsoft SQL Server Management Studio', level: 81 },
      ]
    },
    {
      category: 'Domain Concepts',
      icon: '🔬',
      color: '#6c63ff',
      skills: [
        { name: 'IoT Integration', level: 80 },
        { name: 'Embedded System Design', level: 82 },
        { name: 'VLSI Design', level: 70 },
        { name: 'Digital Signal Processing', level: 72 },
        { name: 'Circuit Design', level: 81 },
      ]
    }
  ];
}
