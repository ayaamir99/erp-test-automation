import { test, expect } from "../fixtures/authFixture";
import { SaleInvoicePage } from "../pages/SaleInvoicePage";

test.describe("Sale Invoice", () => {
  test.setTimeout(120_000);
  let invoicePage: SaleInvoicePage;

  test.beforeEach(async ({ authenticatedPage }) => {
    invoicePage = new SaleInvoicePage(authenticatedPage);
  });

  test("Create sale form and validate required product", async () => {
    await invoicePage.navigate();

    await invoicePage.selectPartner("عميل نقدي");
    await expect(invoicePage.page.getByRole("heading", { name: "إضافة عملية بيع جديدة" })).toBeVisible();
    await expect(invoicePage.page.locator("#customer_id")).toHaveValue(/.+/);

   // await invoicePage.selectProduct("منتج 1");
    const validationMessage = await invoicePage.saveInvoice();
    expect(validationMessage).toBe("حقل المنتجات مطلوب.");
  });

  test("Create sale form and show sale details", async () => {
    await invoicePage.navigate();
    await invoicePage.selectPartner("عميل نقدي");
    await expect(invoicePage.page.getByRole("heading", { name: "إضافة عملية بيع جديدة" })).toBeVisible();
    await expect(invoicePage.page.getByRole("heading", { name: "تفاصيل الطلب", exact: true })).toBeVisible();
  });

  test("Discover available sale products", async () => {
    await invoicePage.navigate();
    await invoicePage.selectPartner("عميل نقدي");

    const search = invoicePage.page.getByPlaceholder("قم بالمسح أو اكتب كود المنتج");
    await search.fill("1");
    await search.press("Enter");
    await invoicePage.page.waitForTimeout(1500);

    console.log(await invoicePage.page.locator("body").innerText());
  });
});
