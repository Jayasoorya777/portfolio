import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './achievements.html',
  styleUrls: ['./achievements.css']
})
export class Achievements {
  achievements = [
    {
      title: 'Best Project — VISAI 2023',
      description: 'Awarded Best Project at VISAI 2023 for our innovative Radiosonde-based atmospheric monitoring project.',
      icon: '🏆',
      color: '#f9ca24'
    },
    {
      title: '3rd Place — BIS PROTECH V1',
      description: 'Secured third place in the Bureau of Indian Standards (BIS) PROTECH V1 project display event at VIT.',
      icon: '🥉',
      color: '#cd7f32'
    }
  ];

  certifications = [
    {
      title: 'Microsoft Certified: Azure Fundamentals',
      issuer: 'Microsoft',
      code: 'AZ-900',
      initials: 'Az',
      color: '#0078d4'
    },
    {
      title: 'Microsoft Certified: Azure AI Fundamentals',
      issuer: 'Microsoft',
      code: 'AI-900',
      initials: 'AI',
      color: '#7719aa'
    },
    {
      title: 'C Language Programming',
      issuer: 'CATS',
      code: 'C-LANG',
      initials: 'C',
      color: '#6c63ff'
    },
    {
      title: 'Opto-Electronic Transceiver Array',
      issuer: 'IISc Bangalore',
      code: 'OTA',
      initials: 'OE',
      color: '#43e97b'
    }
  ];
}
