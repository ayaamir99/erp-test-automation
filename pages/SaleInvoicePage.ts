import { Page } from "@playwright/test";
import { BaseInvoicePage } from "./BaseInvoicePage";

export class SaleInvoicePage extends BaseInvoicePage {
  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await this.page.goto("/dashboard/sales/create");
  }

  // Legacy method name for backward compatibility
  async selectPartner("ALI") {
  
    await this.selectPartner(customerName);
  }
}