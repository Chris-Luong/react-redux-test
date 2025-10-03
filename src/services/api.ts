import { DataItem } from "../store/slices/dataSlice";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8080";

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("API request failed:", error);
      throw error;
    }
  }

  async getItems(): Promise<DataItem[]> {
    return this.request<DataItem[]>("/api/items");
  }

  async getItem(id: string): Promise<DataItem> {
    return this.request<DataItem>(`/api/items/${id}`);
  }

  async createItem(
    item: Omit<DataItem, "id" | "createdAt" | "updatedAt">
  ): Promise<DataItem> {
    return this.request<DataItem>("/api/items", {
      method: "POST",
      body: JSON.stringify(item),
    });
  }

  async updateItem(item: DataItem): Promise<DataItem> {
    return this.request<DataItem>(`/api/items/${item.id}`, {
      method: "PUT",
      body: JSON.stringify(item),
    });
  }

  async deleteItem(id: string): Promise<void> {
    return this.request<void>(`/api/items/${id}`, {
      method: "DELETE",
    });
  }
}

export const apiService = new ApiService();
