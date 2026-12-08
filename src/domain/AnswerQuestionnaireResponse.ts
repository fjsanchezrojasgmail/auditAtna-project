import { Reference } from './Indentifier';
import { Coding } from './Coding';
import { Extension } from './fhir/r4/base/Extension';
import { Quantity, Attachment } from './fhir/r4/basic-resources/RequestGroup';
import { ItemQuestionnaireResponse } from './ItemQuestionnaireResponse';

export interface AnswerQuestionnaireResponse {
  id?: string;
  extension?: Extension[];
  modifierExtension?: Extension[];

  // value[x]
  valueBoolean?: boolean;
  valueDecimal?: number;
  valueInteger?: number;
  valueDate?: string;
  valueDateTime?: string;
  valueTime?: string;
  valueString?: string;
  valueUri?: string;
  valueAttachment?: Attachment;
  valueCoding?: Coding;
  valueQuantity?: Quantity;
  valueReference?: Reference;

  item?: ItemQuestionnaireResponse[]; // Sub-ítems dependientes de esta respuesta
}
