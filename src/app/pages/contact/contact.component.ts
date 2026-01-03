import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { fadeIn } from '../../shared/animations';
@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  animations: [fadeIn]
})
export class ContactComponent implements OnInit{

   contactForm: FormGroup;
  submitted = false;
  showSuccess = false;

  contactInfo = [
    {
      icon: '📍',
      title: 'Our Location',
      details: ['123 Industrial Area', 'Sector 45, Mumbai', 'Maharashtra 400001']
    },
    {
      icon: '📞',
      title: 'Phone Number',
      details: ['+91 910000000000', '+91 9000000000', 'Mon-Sun: 24/7 Available']
    },
    {
      icon: '✉️',
      title: 'Email Address',
      details: ['info@premiumcranes.com', 'sales@premiumcranes.com', 'support@premiumcranes.com']
    },
    {
      icon: '⏰',
      title: 'Working Hours',
      details: ['24/7 Emergency Support', 'Office: 9 AM - 6 PM', 'Monday - Saturday']
    }
  ];

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit(): void {}

  get f() {
    return this.contactForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    if (this.contactForm.invalid) {
      return;
    }

    // Simulate form submission
    console.log('Form Data:', this.contactForm.value);
    
    this.showSuccess = true;
    this.contactForm.reset();
    this.submitted = false;

    // Hide success message after 5 seconds
    setTimeout(() => {
      this.showSuccess = false;
    }, 5000);
  }

}
