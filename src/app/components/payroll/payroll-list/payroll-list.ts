import { Component, ViewChild } from '@angular/core';
import { NgClass } from '@angular/common';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-payroll-list',
  imports: [LucideAngularModule, MatTableModule, MatPaginatorModule, NgClass],
  templateUrl: './payroll-list.html',
  styleUrl: './payroll-list.css',
})
export class PayrollList {
  displayedColumns: string[] = [
    'employee_name',
    'start_date',
    'end_date',
    'total_days',
    'total_hours',
    'invoice_amount',
    'status',
    'action',
  ];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
}

export interface PeriodicElement {
  employee_name: string;
  start_date: string;
  end_date: string;
  total_days: number;
  total_hours: number;
  invoice_amount: number;
  status: string;
  action: any;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {
    employee_name: 'Hydrogen',
    start_date: '2024-01-01',
    end_date: '2024-01-31',
    total_days: 30,
    total_hours: 240,
    invoice_amount: 5000,
    status: 'Paid',
    action: null,
  },
  {
    employee_name: 'Helium',
    start_date: '2024-02-01',
    end_date: '2024-02-28',
    total_days: 28,
    total_hours: 224,
    invoice_amount: 4500,
    status: 'Unpaid',
    action: null,
  },
];
