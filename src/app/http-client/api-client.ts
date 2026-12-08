export class HttpError extends Error {
constructor(public status: number, message: string) {
super(message);
this.name = "HttpError";
}
}
export class ApiClient {
constructor(private readonly baseUrl: string) {}
async request<T>(
path: string,
options: RequestInit = {}
): Promise<T> {
const response = await fetch(`${this.baseUrl}${path}`, {
...options,
headers: {
"Content-Type": "application/fhir+json",
Accept: "application/fhir+json",
...options.headers
}
});
if (!response.ok) {
const message = await response.text();
throw new HttpError(response.status, message || response.statusText);
}
if (response.status === 204) return undefined as T;
return response.json() as Promise<T>;
}
get<T>(path: string): Promise<T> {
return this.request<T>(path);
}
post<T>(path: string, body: unknown): Promise<T> {
return this.request<T>(path, {
method: "POST", body: JSON.stringify(body)
});
}
put<T>(path: string, body: unknown): Promise<T> {
return this.request<T>(path, {
method: "PUT", body: JSON.stringify(body)
});
}
delete(path: string): Promise<void> {
return this.request<void>(path, { method: "DELETE" });
}
}