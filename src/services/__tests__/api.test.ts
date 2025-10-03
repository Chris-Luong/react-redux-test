import { apiService } from "../api";

// Mock fetch
global.fetch = jest.fn();

describe("ApiService", () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  describe("getItems", () => {
    it("should fetch items successfully", async () => {
      const mockItems = [
        {
          id: "1",
          title: "Test Item",
          description: "Test Description",
          status: "active",
          createdAt: "2023-01-01",
          updatedAt: "2023-01-01",
        },
      ];

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockItems,
      });

      const result = await apiService.getItems();

      expect(fetch).toHaveBeenCalledWith(
        "http://localhost:8080/api/items",
        expect.objectContaining({
          headers: {
            "Content-Type": "application/json",
          },
        })
      );
      expect(result).toEqual(mockItems);
    });

    it("should handle fetch error", async () => {
      (fetch as jest.Mock).mockRejectedValueOnce(new Error("Network error"));

      await expect(apiService.getItems()).rejects.toThrow("Network error");
    });

    it("should handle HTTP error", async () => {
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 500,
      });

      await expect(apiService.getItems()).rejects.toThrow(
        "HTTP error! status: 500"
      );
    });
  });

  describe("createItem", () => {
    it("should create item successfully", async () => {
      const newItem = {
        title: "New Item",
        description: "New Description",
        status: "active" as const,
      };

      const createdItem = {
        id: "1",
        ...newItem,
        createdAt: "2023-01-01",
        updatedAt: "2023-01-01",
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => createdItem,
      });

      const result = await apiService.createItem(newItem);

      expect(fetch).toHaveBeenCalledWith(
        "http://localhost:8080/api/items",
        expect.objectContaining({
          method: "POST",
          body: JSON.stringify(newItem),
          headers: {
            "Content-Type": "application/json",
          },
        })
      );
      expect(result).toEqual(createdItem);
    });
  });

  describe("updateItem", () => {
    it("should update item successfully", async () => {
      const item = {
        id: "1",
        title: "Updated Item",
        description: "Updated Description",
        status: "active" as const,
        createdAt: "2023-01-01",
        updatedAt: "2023-01-01",
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => item,
      });

      const result = await apiService.updateItem(item);

      expect(fetch).toHaveBeenCalledWith(
        "http://localhost:8080/api/items/1",
        expect.objectContaining({
          method: "PUT",
          body: JSON.stringify(item),
          headers: {
            "Content-Type": "application/json",
          },
        })
      );
      expect(result).toEqual(item);
    });
  });

  describe("deleteItem", () => {
    it("should delete item successfully", async () => {
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({}),
      });

      await apiService.deleteItem("1");

      expect(fetch).toHaveBeenCalledWith(
        "http://localhost:8080/api/items/1",
        expect.objectContaining({
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        })
      );
    });
  });
});
