export interface Narrative extends Element {
    status: "generated" | "extensions" | "additional" | "empty";
    div: string;
}
