import { expect, Page } from "@playwright/test";
import { BaseInvoicePage } from "./BaseInvoicePage";

export class PurchaseInvoicePage extends BaseInvoicePage {
  private readonly nativeSupplierDropdown = this.page.locator("#supplier_id");
  private readonly productCodeInput = this.page.getByPlaceholder("قم بالمسح أو اكتب كود المنتج");
  private readonly nativeSaveButton = this.page.getByRole("button", { name: "حفظ", exact: true });

  constructor(page: Page) {
    super(page);
  }
 
  async navigate() {
    await this.page.goto("/dashboard/purchases/create", {
      waitUntil: "domcontentloaded",
      timeout: 60_000,
    });
  }

  async selectSupplier(supplierName: string) {
    await this.nativeSupplierDropdown.waitFor({ state: "visible", timeout: 30_000 });
    await this.page.locator(".loader-overlay").waitFor({ state: "hidden", timeout: 30_000 }).catch(() => {});
    const matchingValue = await this.nativeSupplierDropdown.locator("option").evaluateAll(
      (options, name) => options.find((option) => option.textContent?.includes(name))?.getAttribute("value"),
      supplierName,
    );
    if (!matchingValue) {
      throw new Error(`Supplier "${supplierName}" was not found in the dropdown`);
    }
    await this.nativeSupplierDropdown.selectOption(matchingValue);
  }

  async addInvoiceLine(product: string, qty: number, price: number, discount = 0) {
    await this.productCodeInput.fill(product);
    await this.productCodeInput.press("Enter");
  }

  async saveInvoice() {
    await this.nativeSaveButton.click();
  }

  async getInvoiceStatus(): Promise<string> {
    const checkedStatus = this.page.getByRole("radio", { checked: true });
    return (await checkedStatus.textContent()) ?? "";
  }

  async getInvoiceNumber(): Promise<string> {
    const sourceNumber = this.page.locator('input[placeholder=""], input[name*="reference"], input[name*="source"]').first();
    return (await sourceNumber.inputValue().catch(() => "")) ?? "";
  }

  async getInvoiceTotal(): Promise<string> {
    return (await this.page.getByText("المجموع الكلي").locator("..").locator("..").textContent()) ?? "";
  }

  async confirmInvoice() {
    await this.page.getByRole("radio", { name: "مكتمل", exact: true }).check();
  }

  async verifyTotal(expected: string) {
    await expect(this.page.getByText("المجموع الكلي").locator("..").locator("..")).toContainText(expected);
  }
}
