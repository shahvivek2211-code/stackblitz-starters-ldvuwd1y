
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  // Template-driven example
  orderDate: Date | null = null;

  // Boundaries
  minDate = new Date(); // today
  maxDate = new Date(new Date().setMonth(new Date().getMonth() + 3)); // +3 months

  // Reactive form example
  form = new FormGroup({
    deliveryAt: new FormControl<Date | null>(null, Validators.required)
  });

  ngOnInit(): void {
    // Set defaults (optional)
    this.orderDate = new Date(); // now
    this.form.patchValue({
      deliveryAt: new Date(new Date().getTime() + 60 * 60 * 1000) // +1 hour
    });
  }

  onDateTimeChange(ev: any) {
    const val: Date | undefined = ev?.value;
    console.log('DateTime changed:', val);
  }

  submit(): void {
    if (this.form.valid) {
      console.log('Form payload:', this.form.value);
      alert('Submitted: ' + (this.form.value.deliveryAt?.toString() ?? 'null'));
    } else {
      this.form.markAllAsTouched();
    }
  }

  // Example custom validation for business hours (09:00–18:00)
  isWithinBusinessHours(d: Date): boolean {
    const hour = d.getHours();
    return hour >= 9 && hour <= 18;
  }
}
