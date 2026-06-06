import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  contactInfo = [
    { icon: '📧', label: 'Email', value: 'jayasoorya213@gmail.com', href: 'mailto:jayasoorya213@gmail.com', svg: null },
    { icon: null, label: 'LinkedIn', value: 'jayasoorya-v-760995198', href: 'https://linkedin.com/in/jayasoorya-v-760995198', svg: 'linkedin' },
    { icon: null, label: 'GitHub', value: 'Jayasoorya777', href: 'https://github.com/Jayasoorya777', svg: 'github' },
    { icon: null, label: 'Instagram', value: 'jayasoorya._.07', href: 'https://instagram.com/jayasoorya._.07', svg: 'instagram' },
    { icon: '📍', label: 'Location', value: 'Bengaluru, India', href: null, svg: null },
  ];
}
