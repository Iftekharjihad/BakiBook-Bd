export const API_URL =
  process.env.API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:5000";

export type AuthResponse = {
  token: string;
  expiresAtUtc: string;
  userId: string;
  fullName: string;
  shopName: string;
  email: string;
  role: "Owner" | "Staff";
  shopOwnerId: string;
};

export type CurrentUser = {
  userId: string;
  fullName: string;
  shopName: string;
  email: string;
  role: "Owner" | "Staff";
  shopOwnerId: string;
};

export class ApiError extends Error {
  fieldErrors?: Record<string, string[]>;
  status?: number;

  constructor(message: string, fieldErrors?: Record<string, string[]>, status?: number) {
    super(message);
    this.fieldErrors = fieldErrors;
    this.status = status;
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (response.ok) return response.json();

  let message = "Something went wrong. Please try again.";
  let fieldErrors: Record<string, string[]> | undefined;

  try {
    const problem = await response.json();
    if (problem.title) message = problem.title;
    if (problem.errors) {
      fieldErrors = problem.errors;
      const firstError = Object.values(problem.errors).flat()[0];
      if (typeof firstError === "string") message = firstError;
    }
  } catch {
    // Response JSON na hole default message-i thakbe.
  }

  throw new ApiError(message, fieldErrors, response.status);
}

async function postJson<T>(path: string, body: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      "Backend-e connect kora jacche na. API running ache kina check korun."
    );
  }
  return handleResponse<T>(response);
}

export function registerRequest(data: {
  fullName: string;
  shopName: string;
  email: string;
  password: string;
}) {
  return postJson<AuthResponse>("/api/auth/register", data);
}

export function loginRequest(data: { email: string; password: string }) {
  return postJson<AuthResponse>("/api/auth/login", data);
}

export async function getCurrentUserRequest(
  token: string
): Promise<CurrentUser | null> {
  try {
    const response = await fetch(`${API_URL}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!response.ok) return null;
    return response.json();
  } catch {
    return null;
  }
}

export type Customer = {
  id: string;
  name: string;
  phone: string;
  address: string | null;
  openingDue: number;
  currentBalance: number;
  createdAtUtc: string;
  updatedAtUtc: string;
};

export type CustomerInput = {
  name: string;
  phone: string;
  address: string | null;
  openingDue: number;
};

async function authorizedRequest<T>(
  token: string,
  path: string,
  init: RequestInit = {}
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(init.body ? { "Content-Type": "application/json" } : {}),
      },
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      "Backend-e connect kora jacche na. API running ache kina check korun."
    );
  }

  if (response.status === 204) return undefined as T;
  return handleResponse<T>(response);
}

export function getCustomersRequest(token: string, search?: string) {
  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  return authorizedRequest<Customer[]>(token, `/api/customers${query}`);
}

export function getCustomerRequest(token: string, id: string) {
  return authorizedRequest<Customer>(token, `/api/customers/${id}`);
}

export function createCustomerRequest(token: string, data: CustomerInput) {
  return authorizedRequest<Customer>(token, "/api/customers", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateCustomerRequest(token: string, id: string, data: CustomerInput) {
  return authorizedRequest<Customer>(token, `/api/customers/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteCustomerRequest(token: string, id: string) {
  return authorizedRequest<void>(token, `/api/customers/${id}`, {
    method: "DELETE",
  });
}

export type LedgerEntry = {
  id: string;
  customerId: string;
  type: "Credit" | "Payment";
  amount: number;
  note: string | null;
  entryDate: string;
  createdAtUtc: string;
};

export type CustomerLedger = {
  customerId: string;
  customerName: string;
  phone: string;
  openingDue: number;
  totalCredit: number;
  totalPayment: number;
  currentBalance: number;
  entries: LedgerEntry[];
};

export type LedgerEntryInput = {
  type: "Credit" | "Payment";
  amount: number;
  note: string | null;
  entryDate: string;
};

export function getCustomerLedgerRequest(token: string, customerId: string) {
  return authorizedRequest<CustomerLedger>(
    token,
    `/api/customers/${customerId}/ledger`
  );
}

export function createLedgerEntryRequest(
  token: string,
  customerId: string,
  data: LedgerEntryInput
) {
  return authorizedRequest<{ entry: LedgerEntry; currentBalance: number }>(
    token,
    `/api/customers/${customerId}/ledger/entries`,
    { method: "POST", body: JSON.stringify(data) }
  );
}

export function deleteLedgerEntryRequest(token: string, entryId: string) {
  return authorizedRequest<void>(token, `/api/ledger/entries/${entryId}`, {
    method: "DELETE",
  });
}

export type OverdueCustomer = {
  customerId: string;
  name: string;
  phone: string;
  currentBalance: number;
  lastPaymentDate: string | null;
  daysSinceLastPayment: number;
};

export type DashboardSummary = {
  totalCustomers: number;
  customersWithDue: number;
  totalOutstanding: number;
  totalCreditThisMonth: number;
  totalPaymentThisMonth: number;
  overdueCustomers: OverdueCustomer[];
};

export function getDashboardRequest(token: string) {
  return authorizedRequest<DashboardSummary>(token, "/api/dashboard");
}

// ---- V2: monthly report ----

export type MonthlyReportMonth = {
  month: string;
  monthLabel: string;
  totalCredit: number;
  totalPayment: number;
};

export type MonthlyReport = {
  months: MonthlyReportMonth[];
};

export function getMonthlyReportRequest(token: string) {
  return authorizedRequest<MonthlyReport>(token, "/api/reports/monthly");
}

// ---- V2: products ----

export type Product = {
  id: string;
  name: string;
  unit: string;
  price: number;
  createdAtUtc: string;
  updatedAtUtc: string;
};

export type ProductInput = {
  name: string;
  unit: string;
  price: number;
};

export function getProductsRequest(token: string, search?: string) {
  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  return authorizedRequest<Product[]>(token, `/api/products${query}`);
}

export function getProductRequest(token: string, id: string) {
  return authorizedRequest<Product>(token, `/api/products/${id}`);
}

export function createProductRequest(token: string, data: ProductInput) {
  return authorizedRequest<Product>(token, "/api/products", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateProductRequest(token: string, id: string, data: ProductInput) {
  return authorizedRequest<Product>(token, `/api/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteProductRequest(token: string, id: string) {
  return authorizedRequest<void>(token, `/api/products/${id}`, {
    method: "DELETE",
  });
}

// ---- V2: staff (owner only) ----

export type StaffMember = {
  userId: string;
  fullName: string;
  email: string;
  createdAtUtc: string;
};

export type StaffInput = {
  fullName: string;
  email: string;
  password: string;
};

export function getStaffRequest(token: string) {
  return authorizedRequest<StaffMember[]>(token, "/api/staff");
}

export function createStaffRequest(token: string, data: StaffInput) {
  return authorizedRequest<StaffMember>(token, "/api/staff", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function deleteStaffRequest(token: string, userId: string) {
  return authorizedRequest<void>(token, `/api/staff/${userId}`, {
    method: "DELETE",
  });
}

// ---- V2: password reset ----

export function forgotPasswordRequest(data: { email: string }) {
  return postJson<{ message: string }>("/api/auth/forgot-password", data);
}

export function resetPasswordRequest(data: {
  email: string;
  token: string;
  newPassword: string;
}) {
  return postJson<{ message: string }>("/api/auth/reset-password", data);
}
