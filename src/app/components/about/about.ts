import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class About {
  highlights = [
    { icon: '🎓', label: 'B.Tech ECE', value: 'VIT Chennai — 7.69 CGPA' },
    { icon: '☁️', label: 'Azure Certified', value: 'AZ-900 & AI-900' },
    { icon: '💼', label: 'Experience', value: 'Senior Analyst @ Capgemini' },
    { icon: '📍', label: 'Location', value: 'Bengaluru, India' },
  ];
}
