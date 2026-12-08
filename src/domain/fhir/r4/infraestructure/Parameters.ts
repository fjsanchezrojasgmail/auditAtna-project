
import { Resource } from '../base/Resource';



import { Reference } from '../datatypes/Reference';




import { Attachment, Quantity, Timing } from '../basic-resources/RequestGroup';
import { Ratio, SampledData } from '../basic-resources/Observation';
import { ContactPoint } from '../basic-resources/Device';

import { Money } from '../../../Claim';
import { Signature } from './Signature';
import { Extension } from '../base/Extension';
import { Address } from '../basic-resources/Organization';
import { Annotation } from '../datatypes/Annotation';
import { CodeableConcept } from '../datatypes/CodeableConcept';
import { Coding } from '../datatypes/Coding';
import { HumanName } from '../basic-resources/Patient';
import { Identifier, Period } from '../datatypes/Indentifier';


export interface ParametersParameter {
    id?: string;
    extension?: Extension[];
    modifierExtension?: Extension[];

    name: string;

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

    valueAddress?: Address;
    valueAge?: Quantity;
    valueAnnotation?: Annotation;
    valueAttachment?: Attachment;
    valueCodeableConcept?: CodeableConcept;
    valueCoding?: Coding;
    valueContactPoint?: ContactPoint;
    valueCount?: Quantity;
    valueDistance?: Quantity;
    valueDuration?: Quantity;
    valueHumanName?: HumanName;
    valueIdentifier?: Identifier;
    valueMoney?: Money;
    valuePeriod?: Period;
    valueQuantity?: Quantity;
    valueRange?: Range;
    valueRatio?: Ratio;
    valueReference?: Reference;
    valueSampledData?: SampledData;
    valueSignature?: Signature;
    valueTiming?: Timing;

    resource?: Resource;
    part?: ParametersParameter[];
}

export interface Parameters extends Resource {
    resourceType: 'Parameters';
    parameter?: ParametersParameter[];
}
