import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.html',
  styleUrls: ['./education.css']
})
export class Education {
  educations = [
    {
      degree: 'B.Tech — Electronics & Communication Engineering',
      institution: 'Vellore Institute of Technology, Chennai',
      period: '09/2021 — 05/2025',
      grade: 'CGPA: 7.69',
      icon: '🎓',
      courses: ['Microprocessors', 'Embedded System Design', 'VLSI', 'IoT', 'Digital & Analog Electronics'],
      color: '#6c63ff'
    },
    {
      degree: '12th Grade — Higher Secondary',
      institution: 'Cambridge Public e-School, Krishnagiri',
      period: '04/2020 — 07/2021',
      grade: '80.4%',
      icon: '📚',
      courses: [],
      color: '#ff6584'
    },
    {
      degree: '10th Grade — Secondary School',
      institution: 'Sri Vijay Vidyalaya Matric Hr Sec School, Krishnagiri',
      period: '06/2018 — 04/2019',
      grade: '86.8%',
      icon: '🏫',
      courses: [],
      color: '#43e97b'
    }
  ];
}
