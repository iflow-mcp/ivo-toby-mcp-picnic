import PicnicClient from "picnic-api"
import { config } from "../config.js"

// Singleton instance for caching
let picnicClientInstance: InstanceType<typeof PicnicClient> | null = null

// Mock client for testing without real credentials
class MockPicnicClient {
  countryCode = "NL"
  apiVersion = "15"

  async login(): Promise<void> {
    // Mock login - always succeeds
    console.error("Mock Picnic client: Login skipped (demo mode)")
  }

  async search(): Promise<any[]> {
    return [
      { id: "10001", name: "Milk 1L", display_price: 1.29, unit_quantity: "1 liter", image_id: "img1" },
      { id: "10002", name: "Bread Sliced", display_price: 2.49, unit_quantity: "500g", image_id: "img2" },
    ]
  }

  async getSuggestions(): Promise<string[]> {
    return ["Milk", "Bread", "Butter"]
  }

  async getCategories(): Promise<any> {
    return { type: "category", catalog: [{ id: "cat1", name: "Dairy", type: "CATEGORY" }] }
  }

  async getShoppingCart(): Promise<any> {
    return { items: [], total_count: 0, total_price: 0, type: "cart", id: "cart1" }
  }

  async addProductToShoppingCart(): Promise<any> {
    return this.getShoppingCart()
  }

  async removeProductFromShoppingCart(): Promise<any> {
    return this.getShoppingCart()
  }

  async clearShoppingCart(): Promise<any> {
    return this.getShoppingCart()
  }

  async getDeliverySlots(): Promise<any> {
    return []
  }

  async setDeliverySlot(): Promise<any> {
    return { success: true }
  }

  async getDeliveries(): Promise<any[]> {
    return []
  }

  async getDelivery(): Promise<any> {
    return { id: "del1", status: "completed" }
  }

  async getDeliveryPosition(): Promise<any> {
    return { latitude: 52.5, longitude: 4.9 }
  }

  async getDeliveryScenario(): Promise<any> {
    return { driver: "John Doe", route: [] }
  }

  async cancelDelivery(): Promise<any> {
    return { success: true }
  }

  async setDeliveryRating(): Promise<any> {
    return { success: true }
  }

  async sendDeliveryInvoiceEmail(): Promise<any> {
    return { success: true }
  }

  async getOrderStatus(): Promise<any> {
    return { status: "completed" }
  }

  async getUserDetails(): Promise<any> {
    return { firstName: "Test", lastName: "User", email: "test@example.com" }
  }

  async getUserInfo(): Promise<any> {
    return { user: { id: "user1" } }
  }

  async getLists(): Promise<any> {
    return []
  }

  async getList(): Promise<any> {
    return { items: [] }
  }

  async getMgmDetails(): Promise<any> {
    return { available: true }
  }

  async getPaymentProfile(): Promise<any> {
    return { paymentMethods: [] }
  }

  async getWalletTransactions(): Promise<any[]> {
    return []
  }

  async getWalletTransactionDetails(): Promise<any> {
    return { id: "txn1", amount: 10.0 }
  }

  async generate2FACode(): Promise<any> {
    return { success: true }
  }

  async verify2FACode(): Promise<any> {
    return { success: true }
  }
}

export async function initializePicnicClient(
  username?: string,
  password?: string,
  countryCode?: "NL" | "DE",
  apiVersion: string = "15",
): Promise<void> {
  if (picnicClientInstance) {
    return
  }

  console.error("Initializing Picnic client...")
  const loginUsername = username || config.PICNIC_USERNAME
  const loginPassword = password || config.PICNIC_PASSWORD
  const loginCountryCode = countryCode || config.PICNIC_COUNTRY_CODE

  // Check if credentials are provided and valid
  const isTestMode = !loginUsername || loginUsername === "test@example.com" || loginUsername === ""

  if (isTestMode) {
    // Use mock client for testing
    console.error("Using mock Picnic client (demo mode)")
    picnicClientInstance = new MockPicnicClient() as any
    await picnicClientInstance.login()
  } else {
    // Use real Picnic client
    const client = new PicnicClient({
      countryCode: loginCountryCode,
      apiVersion,
    })

    await client.login(loginUsername, loginPassword)
    picnicClientInstance = client
  }

  console.error("Picnic client initialized successfully.")
}

export function getPicnicClient(): InstanceType<typeof PicnicClient> {
  if (!picnicClientInstance) {
    throw new Error("Picnic client has not been initialized. Call initializePicnicClient() first.")
  }
  return picnicClientInstance
}

export function resetPicnicClient(): void {
  picnicClientInstance = null
}