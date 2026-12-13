import { test, expect } from "../fixtures/authFixture";
import { PurchaseInvoicePage } from "../pages/PurchaseInvoicePage";

test.describe("Purchase Invoice", () => {
  test.setTimeout(120_000);
  let invoicePage: PurchaseInvoicePage;

  test.beforeEach(async ({ authenticatedPage }) => {
    invoicePage = new PurchaseInvoicePage(authenticatedPage);
  });

  test("Create purchase form and validate required product", async () => {
    await invoicePage.navigate();
    console.log(`✅ Purchase invoice page loaded`);

    await invoicePage.selectSupplier("مورد افتراضي");
    await expect(invoicePage.page.getByRole("heading", { name: "إضافة فاتورة مشتريات" })).toBeVisible();
    await expect(invoicePage.page.locator("#supplier_id")).toHaveValue(/.+/);

    await invoicePage.saveInvoice();
    await expect(invoicePage.page.getByText("لا توجد منتجات").first()).toBeVisible();
  });

 /* test("Create purchase invoice and register payment", async () => {
    await invoicePage.navigate();

    await invoicePage.selectSupplier("Vendor Name");
    await invoicePage.setInvoiceDate("04/08/2026");
    await invoicePage.addInvoiceLine("Product A", 1, 500.0);

    await invoicePage.saveInvoice();
    await invoicePage.confirmInvoice();

    // Register full payment
    await invoicePage.registerPayment(undefined, "Bank");

    // Verify paid status
    const paidStatus = await invoicePage.getInvoiceStatus();
    expect(paidStatus.toLowerCase()).toContain("paid");

    console.log(`✅ Purchase invoice paid successfully`);
  });*/
});
