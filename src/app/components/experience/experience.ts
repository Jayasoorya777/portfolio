import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrls: ['./experience.css']
})
export class Experience {
  experiences = [
    {
      role: 'Senior Analyst',
      company: 'Capgemini',
      location: 'Bengaluru',
      period: 'September 2025*',
      type: 'Full-time',
      logo: 'logos/capgemini.png',
      color: '#6c63ff',
      points: [
        'Developed an E-Shopping Cart application using .NET (backend) and Angular (frontend) for efficient user interaction and data management.',
        'Built a cross-platform code migration converter that translates C# to Java Spring Boot using Generative AI.',
        'Gained hands-on experience with Azure Cloud Services for application deployment and cloud management.'
      ]
    },
    {
      role: 'Electronics Engineer',
      company: 'D-Rube Labs & Research Pvt. Ltd',
      location: 'India',
      period: 'February 2025',
      type: 'Internship',
      logo: 'logos/drube.png',
      color: '#6c63ff',
      points: [
        'Designed and implemented circuit boards for electronic devices ensuring functionality and compliance with industry standards.',
        'Collaborated with cross-functional teams to troubleshoot hardware issues, enhancing product performance.'
      ]
    },
    {
      role: 'Project Trainee',
      company: 'LRDE – DRDO',
      location: 'Bangalore',
      period: 'July 2024',
      type: 'Internship',
      logo: 'logos/drdo.png',
      color: '#6c63ff',
      points: [
        'Worked with optoelectronic devices in photonics to design, develop, and test high-performance optical systems.',
        'Collaborated with cross-functional teams to optimize performance and ensure industry-standard compliance.'
      ]
    },
    {
      role: 'Data Analyst',
      company: 'Indian Meteorological Observatory',
      location: 'Chennai',
      period: 'September 2023',
      type: 'Internship',
      logo: 'logos/imd.png',
      color: '#6c63ff',
      points: [
        'Analyzed meteorological data from sensors using statistical analysis and visualization for weather forecasting Meteoplot.',
        'Assisted in developing computer models to enhance prediction accuracy.'
      ]
    }
  ];
}
