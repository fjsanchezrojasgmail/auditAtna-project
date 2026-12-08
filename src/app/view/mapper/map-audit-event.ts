import { AuditEvent } from "../../services/interfaces/IAuditEventAppService";
import { AuditEventView } from "../model/audit-event-view";

export function mapAuditEvent(
    event: AuditEvent
): AuditEventView {

    const agent = event.agent?.[0];
    const entity = event.entity?.[0];

    return {
        id: event.id ?? '',
        date: new Date(event.recorded),
        type: event.type?.display ?? '',
        subtype: event.subtype?.[0]?.display ?? '',
        action: event.action ?? '',
        outcome: event.outcome ?? '',
        outcomeDescription: event.outcomeDesc,
        agent: agent?.who?.display,
        resource: entity?.what?.display,
        application: event.source?.observer?.display,
        ipAddress: agent?.network?.address
    };
}
