import { Page } from "@playwright/test";
import { BaseInvoicePage } from "./BaseInvoicePage";

export class SaleInvoicePage extends BaseInvoicePage {
  private readonly nativeCustomerDropdown = this.page.locator("#customer_id");
  private readonly productCodeInput = this.page.getByPlaceholder("قم بالمسح أو اكتب كود المنتج");
  private readonly nativeSaveButton = this.page.getByRole("button", { name: "حفظ", exact: true });

  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await this.page.goto("/dashboard/sales/create", {
      waitUntil: "domcontentloaded",
      timeout: 60_000,
    });
  }

  async selectCustomer(customerName: string) {
    await this.selectPartner(customerName);
  }

  async selectPartner(partnerName: string) {
    await this.nativeCustomerDropdown.waitFor({ state: "visible", timeout: 30_000 });
    await this.page.locator(".loader-overlay").waitFor({ state: "hidden", timeout: 30_000 }).catch(() => {});
    const matchingValue = await this.nativeCustomerDropdown.locator("option").evaluateAll(
      (options, name) => options.find((option) => option.textContent?.includes(name))?.getAttribute("value"),
      partnerName,
    );
    if (!matchingValue) {
      throw new Error(`Customer "${partnerName}" was not found in the dropdown`);
    }
    await this.nativeCustomerDropdown.selectOption(matchingValue);
  }

  async addInvoiceLine(product: string, qty: number, price: number, discount = 0) {
    await this.productCodeInput.fill(product);
    await this.productCodeInput.press("Enter");
  }

  async saveInvoice() {
    await this.nativeSaveButton.click();

    const continueButton = this.page.getByRole("button", {
      name: "نعم",
      exact: true,
    });

    await continueButton.waitFor({ state: "visible", timeout: 5_000 }).catch(() => {});
    if (await continueButton.isVisible()) {
      await continueButton.click();
    }

    const requiredProductHeading = this.page.getByRole("heading", {
      name: "حقل المنتجات مطلوب.",
      exact: true,
    });

    await requiredProductHeading.waitFor({ state: "visible", timeout: 10_000 }).catch(() => {});
    if (await requiredProductHeading.isVisible()) {
      return "حقل المنتجات مطلوب.";
    }

    return null;
  }
}