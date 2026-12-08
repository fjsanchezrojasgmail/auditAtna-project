import { Ratio } from "../basic-resources/Observation";
import { Address, ContactPoint, HumanName } from "../basic-resources/Practitioner";
import { Attachment, Expression, Quantity, Timing } from "../basic-resources/RequestGroup";
import { Annotation } from "../datatypes/Annotation";
import { CodeableConcept } from "../datatypes/CodeableConcept";
import { Coding } from "../datatypes/Coding";
import { Identifier, Period, Reference } from "../datatypes/Indentifier";


export interface Extension {
  id?: string;
  url: string;

  // Tipos primitivos más habituales en value[x]
  valueBase64Binary?: string;
  valueBoolean?: boolean;
  valueCanonical?: string;
  valueCode?: string;
  valueDate?: string;
  valueDateTime?: string;
  valueDecimal?: number;
  valueId?: string;
  valueInstant?: string;
  valueInteger?: number;
  valueMarkdown?: string;
  valueOid?: string;
  valuePositiveInt?: number;
  valueString?: string;
  valueTime?: string;
  valueUnsignedInt?: number;
  valueUri?: string;
  valueUrl?: string;
  valueUuid?: string;

  // Tipos complejos más habituales en value[x]
  valueAddress?: Address;
  valueAnnotation?: Annotation;
  valueAttachment?: Attachment;
  valueCodeableConcept?: CodeableConcept;
  valueCoding?: Coding;
  valueContactPoint?: ContactPoint;
  valueExpression?: Expression;
  valueHumanName?: HumanName;
  valueIdentifier?: Identifier;
  valuePeriod?: Period;
  valueQuantity?: Quantity;
  valueRange?: Range;
  valueRatio?: Ratio;
  valueReference?: Reference;
  valueTiming?: Timing;

  // Extensiones anidadas (extensiones complejas)
  extension?: Extension[];
}
