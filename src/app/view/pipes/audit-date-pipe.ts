import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'auditDate',
    standalone: true
})
export class AuditDatePipe implements PipeTransform {

    transform(value: Date | string | null | undefined): string {
        if (!value) {
            return 'N/A';
        }

        const date = new Date(value);

        if (isNaN(date.getTime())) {
            return 'Invalid date';
        }

        return new Intl.DateTimeFormat('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        }).format(date);
    }
}
