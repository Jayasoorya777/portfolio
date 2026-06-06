import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class Projects {
  projects = [
    {
      title: 'E-Shopping Cart Application',
      description: 'A full-stack e-commerce application with robust user interaction and data management, featuring product catalog, cart, and order management.',
      tags: ['.NET', 'Angular', 'Azure', 'SQL Server'],
      image: 'projects/shopping-cart.png',
      category: 'Full-Stack'
    },
    {
      title: 'AI Code Migration Converter',
      description: 'Cross-platform code migration tool powered by Generative AI that translates C# code to Java Spring Boot, reducing manual migration effort significantly.',
      tags: ['Generative AI', 'C#', 'Java', 'Spring Boot'],
      image: 'projects/ai-migration.png',
      category: 'AI/ML'
    },
    {
      title: 'Automated Nurse Assistant Robot',
      description: 'Intelligent robotics system designed to assist in healthcare environments. Applied electronics expertise in developing and maintaining the robot for efficient functionality.',
      tags: ['Robotics', 'Embedded C', 'Electronics', 'Arduino'],
      image: 'projects/nurse-robot.png',
      category: 'Robotics'
    },
    {
      title: 'Energy Harvesting via Optical Fiber',
      description: 'Designed an underwater system using Fiber Bragg Gratings (FBGs) for data communication and energy harvesting with high Q Factors and minimal bit error rates.',
      tags: ['Photonics', 'OptiSystem', 'FBG', 'MATLAB'],
      image: 'projects/optical-fiber.png',
      category: 'Research'
    },
    {
      title: 'Radiosonde Weather Monitoring',
      description: 'Award-winning project (Best Project VISAI 2023) using Radiosonde technology for advanced meteorological data collection and atmospheric analysis.',
      tags: ['IoT', 'Python', 'Data Analysis', 'Sensors'],
      image: 'projects/radiosonde.png',
      category: 'IoT'
    },
    {
      title: 'Meteorological Data Visualizer',
      description: 'Statistical analysis and visualization tool for weather forecasting using Meteoplot. Developed computer models to enhance weather prediction accuracy.',
      tags: ['Python', 'MATLAB', 'Data Viz', 'Statistics'],
      image: 'projects/meteo-data.png',
      category: 'Data'
    }
  ];
}
