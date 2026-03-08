const API_BASE = import.meta.env.VITE_API_URL || "/api";

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private getToken(): string | null {
    return localStorage.getItem("sentinel_token");
  }

  private async request<T>(
    path: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    // Don't set Content-Type for FormData
    if (options.body instanceof FormData) {
      delete headers["Content-Type"];
    }

    const response = await fetch(`${this.baseUrl}${path}`, {
      ...options,
      headers,
    });

    if (response.status === 401) {
      localStorage.removeItem("sentinel_token");
      localStorage.removeItem("sentinel_user");
      window.location.href = "/login";
      throw new Error("Unauthorized");
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Request failed");
    }

    return data.data as T;
  }

  // Auth
  async login(email: string, password: string) {
    return this.request<{ token: string; user: any }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  }

  async register(data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    organizationName: string;
    industry?: string;
    companySize?: string;
  }) {
    return this.request<{ token: string; user: any }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async getProfile() {
    return this.request<any>("/auth/me");
  }

  // Dashboard
  async getDashboardStats(framework?: string) {
    const params = framework ? `?framework=${framework}` : "";
    return this.request<any>(`/dashboard/stats${params}`);
  }

  async getRecentActivity(limit = 10) {
    return this.request<any[]>(`/dashboard/activity?limit=${limit}`);
  }

  // Frameworks
  async getFrameworks() {
    return this.request<any[]>("/frameworks");
  }

  async getOrgFrameworks() {
    return this.request<any[]>("/frameworks/org");
  }

  // Controls
  async getControls(framework?: string) {
    const params = framework ? `?framework=${framework}` : "";
    return this.request<any[]>(`/controls${params}`);
  }

  async getControlDomains(framework?: string) {
    const params = framework ? `?framework=${framework}` : "";
    return this.request<any[]>(`/controls/domains${params}`);
  }

  async getControl(id: string) {
    return this.request<any>(`/controls/${id}`);
  }

  async updateControlStatus(id: string, status: string, assigneeId?: string) {
    return this.request<any>(`/controls/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status, assigneeId }),
    });
  }

  async addControlComment(id: string, content: string) {
    return this.request<any>(`/controls/${id}/comments`, {
      method: "POST",
      body: JSON.stringify({ content }),
    });
  }

  // Evidence
  async getEvidence(params?: { source?: string; controlId?: string; search?: string }) {
    const query = new URLSearchParams();
    if (params?.source) query.set("source", params.source);
    if (params?.controlId) query.set("controlId", params.controlId);
    if (params?.search) query.set("search", params.search);
    const qs = query.toString() ? `?${query.toString()}` : "";
    return this.request<any[]>(`/evidence${qs}`);
  }

  async uploadEvidence(formData: FormData) {
    return this.request<any>("/evidence", {
      method: "POST",
      body: formData,
    });
  }

  async deleteEvidence(id: string) {
    return this.request<any>(`/evidence/${id}`, { method: "DELETE" });
  }

  // Integrations
  async getIntegrationStatus() {
    return this.request<any[]>("/integrations/status");
  }

  async connectIntegration(provider: string, accessToken: string) {
    return this.request<any>("/integrations/connect", {
      method: "POST",
      body: JSON.stringify({ provider, accessToken }),
    });
  }

  async disconnectIntegration(provider: string) {
    return this.request<any>(`/integrations/${provider}/disconnect`, {
      method: "POST",
    });
  }

  // Auditor
  async getAuditRequests(status?: string) {
    const params = status ? `?status=${status}` : "";
    return this.request<any[]>(`/auditor/requests${params}`);
  }

  async createAuditRequest(data: { title: string; description?: string; priority?: string; dueDate?: string }) {
    return this.request<any>("/auditor/requests", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async respondToRequest(id: string, response: string, status?: string) {
    return this.request<any>(`/auditor/requests/${id}/respond`, {
      method: "PATCH",
      body: JSON.stringify({ response, status }),
    });
  }

  async getMessages(channel?: string) {
    const params = channel ? `?channel=${channel}` : "";
    return this.request<any[]>(`/auditor/messages${params}`);
  }

  async sendMessage(content: string, channel?: string) {
    return this.request<any>("/auditor/messages", {
      method: "POST",
      body: JSON.stringify({ content, channel }),
    });
  }

  // Policies
  async getPolicyTemplates(framework?: string) {
    const params = framework ? `?framework=${framework}` : "";
    return this.request<any[]>(`/policies/templates${params}`);
  }

  async getPolicies(framework?: string) {
    const params = framework ? `?framework=${framework}` : "";
    return this.request<any[]>(`/policies${params}`);
  }

  async getPolicy(id: string) {
    return this.request<any>(`/policies/${id}`);
  }

  async generatePolicy(data: {
    title: string;
    framework: string;
    companyName: string;
    industry?: string;
    additionalContext?: string;
  }) {
    return this.request<any>("/policies/generate", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async updatePolicy(id: string, data: { content?: string; title?: string; status?: string }) {
    return this.request<any>(`/policies/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  // Gap Analysis
  async getGapAnalysis(framework?: string) {
    const params = framework ? `?framework=${framework}` : "";
    return this.request<any[]>(`/gap-analysis${params}`);
  }

  async runGapAnalysis(framework?: string) {
    return this.request<any[]>("/gap-analysis/run", {
      method: "POST",
      body: JSON.stringify({ framework }),
    });
  }

  async getGapSummary() {
    return this.request<any>("/gap-analysis/summary");
  }

  // Monitoring
  async getMonitoringChecks(category?: string) {
    const params = category ? `?category=${category}` : "";
    return this.request<any[]>(`/monitoring/checks${params}`);
  }

  async runMonitoringChecks() {
    return this.request<any[]>("/monitoring/run", { method: "POST" });
  }

  async getMonitoringSummary() {
    return this.request<any>("/monitoring/summary");
  }

  // Notifications
  async getNotifications(unreadOnly = false) {
    const params = unreadOnly ? "?unread=true" : "";
    return this.request<any[]>(`/notifications${params}`);
  }

  async getUnreadCount() {
    return this.request<{ count: number }>("/notifications/unread-count");
  }

  async markNotificationRead(id: string) {
    return this.request<any>(`/notifications/${id}/read`, { method: "PATCH" });
  }

  async markAllNotificationsRead() {
    return this.request<any>("/notifications/read-all", { method: "PATCH" });
  }
}

export const api = new ApiClient(API_BASE);
export default api;
