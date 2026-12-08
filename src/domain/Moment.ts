import moment from 'moment';

export interface Moment {
  value?: string;       // Fecha/hora en formato ISO 8601 FHIR (date, dateTime o instant)
  timestamp?: number;   // Epoch en milisegundos
  formatted?: string;   // Representación legible (ej. DD/MM/YYYY HH:mm)
}

export type FhirMoment = Moment;

export class MomentUtil {
  public static readonly FHIR_DATE_FORMAT = 'YYYY-MM-DD';
  public static readonly FHIR_DATETIME_FORMAT = 'YYYY-MM-DDTHH:mm:ss.SSSZ';
  public static readonly DISPLAY_DATE_FORMAT = 'DD/MM/YYYY';
  public static readonly DISPLAY_DATETIME_FORMAT = 'DD/MM/YYYY HH:mm';

  public static formatFhirDate(fhirDate?: string): string {
    if (!fhirDate) {
      return '';
    }
    const parsed = moment(fhirDate);
    return parsed.isValid() ? parsed.format(MomentUtil.DISPLAY_DATE_FORMAT) : fhirDate;
  }

  public static formatFhirDateTime(fhirDateTime?: string): string {
    if (!fhirDateTime) {
      return '';
    }
    const parsed = moment(fhirDateTime);
    return parsed.isValid() ? parsed.format(MomentUtil.DISPLAY_DATETIME_FORMAT) : fhirDateTime;
  }

  public static toFhirInstant(date: Date | moment.Moment | string = new Date()): string {
    const parsed = moment(date);
    return parsed.isValid() ? parsed.format(MomentUtil.FHIR_DATETIME_FORMAT) : '';
  }
}
