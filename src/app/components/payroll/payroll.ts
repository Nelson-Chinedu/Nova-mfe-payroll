import { Component } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { Payment } from './payment/payment';
import { PayrollList } from './payroll-list/payroll-list';

@Component({
  selector: 'app-payroll',
  imports: [LucideAngularModule, Payment, PayrollList],
  templateUrl: './payroll.html',
  styleUrl: './payroll.css',
})
export class Payroll {}
