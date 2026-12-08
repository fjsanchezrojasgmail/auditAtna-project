
import { Component, OnInit, inject } from '@angular/core'
import { FormsModule } from '@angular/forms';
import { AuditEventView } from '../../model/audit-event-view';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { AuditDatePipe } from '../../pipes/audit-date-pipe';
import { AuditService } from '../../../services/AtnaRegistrationServiceUpdated.service';
import { mapAuditEvent } from '../../mapper/map-audit-event';
import { TooltipModule } from 'primeng/tooltip';
import { ProgressSpinnerModule } from 'primeng/progressspinner';



@Component({
  selector: 'app-audit-event-list',
  standalone: true,
  imports: [
    FormsModule,
    TableModule,
    TagModule,
    TooltipModule,
    InputTextModule,
    SelectModule,
    DatePickerModule,
    ButtonModule,
    DialogModule,
    ProgressSpinnerModule,
    AuditDatePipe
  ],
  templateUrl: './audit-event-list.component.html'
})
export class AuditEventListComponent implements OnInit {

  events: AuditEventView[] = [];

  selectedEvent?: AuditEventView;


  searchValue = '';

  selectedOutcome?: string;

  selectedAction?: string;

  dateRange?: Date[];

  outcomeOptions = [
    { label: 'Success', value: '0' },
    { label: 'Minor failure', value: '4' },
    { label: 'Serious failure', value: '8' },
    { label: 'Major failure', value: '12' }
  ];

  actionOptions = [
    { label: 'Create', value: 'C' },
    { label: 'Read', value: 'R' },
    { label: 'Update', value: 'U' },
    { label: 'Delete', value: 'D' },
    { label: 'Execute', value: 'E' }
  ];

  detailVisible = false;

  private auditEventService = inject(AuditService);

  constructor() { }

  loading = false;

  ngOnInit(): void {

    this.loadEvents();

  }

loadEvents(): void {

    this.loading = true;

    setTimeout(() => {

    this.auditEventService.getEvents().subscribe({
        next: (data) => {
            this.events = data.map(event => mapAuditEvent(event));

            console.log('Audit events:', this.events);

            this.loading = false;
        },
        error: (error) => {
            console.error('Error loading audit events:', error);
            this.loading = false;
        }
    });

  }, 5000);
}

  getOutcomeSeverity(outcome: string):
    'success' | 'info' | 'warn' | 'danger' {

    switch (outcome) {
      case '0':
        return 'success';
      case '4':
        return 'warn';
      case '8':
      case '12':
        return 'danger';
      default:
        return 'info';
    }
  }

  getOutcomeLabel(outcome: string): string {
    return outcome === '0'
      ? 'Success'
      : outcome === '4'
        ? 'Minor failure'
        : outcome === '8'
          ? 'Serious failure'
          : outcome === '12'
            ? 'Major failure'
            : `Unknown (${outcome})`;
  }

  openDetails(event: AuditEventView): void {
    this.selectedEvent = event;
    this.detailVisible = true;
  }

  clearFilters(): void {
    this.searchValue = '';
    this.selectedOutcome = undefined;
    this.selectedAction = undefined;
    this.dateRange = undefined;
  }
}
