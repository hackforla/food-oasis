import { expect } from "@playwright/test";
import test from "./helpers/test";

test.beforeEach(async ({ page, helpers }) => {
  await helpers.mockLogin();
});
test.describe("OrganizationEdit", () => {
  test("Should allow entering valid stakeholder data", async ({
    page,
    browserName,
  }) => {
    test.slow(
      browserName === "webkit",
      "Long form flow; webkit needs more than 30s on a busy CI runner"
    );
    await page.getByTestId("menu-button").click();
    await page.getByRole("link", { name: "Add New Organization" }).click();

    await page.getByRole("tab", { name: "Business Hours" }).click();
    await page.getByRole("button", { name: "Add Hours" }).click();
    await page.getByRole("combobox", { name: "Repeat..." }).click();
    await page.getByRole("option", { name: "Every" }).click();
    await page.getByRole("combobox", { name: "Select day..." }).click();
    await page.getByRole("option", { name: "Sun" }).click();
    await page.getByRole("textbox", { name: "Enter opening time..." }).click();
    await page
      .getByRole("textbox", { name: "Enter opening time..." })
      .fill("09:30 AM");
    await page.getByRole("textbox", { name: "Enter closing time..." }).click();
    await page
      .getByRole("textbox", { name: "Enter closing time..." })
      .fill("01:15 PM");
    await page.getByRole("button", { name: "Add Hours" }).click();
    await page.getByText("Repeat...").click();
    await page.getByRole("option", { name: "Every" }).click();
    await page.getByText("Select day...").click();
    await page.getByRole("option", { name: "Mon" }).click();
    await page
      .getByRole("textbox", { name: "Enter opening time..." })
      .nth(1)
      .click();
    await page
      .getByRole("textbox", { name: "Enter opening time..." })
      .nth(1)
      .fill("12:00 PM");
    await page
      .getByRole("textbox", { name: "Enter closing time..." })
      .nth(1)
      .click();
    await page
      .getByRole("textbox", { name: "Enter closing time..." })
      .nth(1)
      .fill("12:30 PM");
  });

  test("does not allow manual edits of latitude and longitude", async ({
    page,
  }) => {
    await page.getByTestId("menu-button").click();
    await page.getByRole("link", { name: "Add New Organization" }).click();

    await expect(
      page.getByRole("textbox", { name: "Latitude *" })
    ).toBeDisabled();
    await expect(
      page.getByRole("textbox", { name: "Longitude *" })
    ).toBeDisabled();
    await expect(
      page.getByText("Latitude must be between", { exact: false })
    ).toHaveCount(0);
    await expect(
      page.getByText("Longitude must be between", { exact: false })
    ).toHaveCount(0);
  });
  test("Should show error when closing time is before opening time", async ({
    page,
    browserName,
  }) => {
    test.slow(
      browserName === "webkit",
      "Long form flow; webkit needs more than 30s on a busy CI runner"
    );
    await page.getByTestId("menu-button").click();
    await page.getByRole("link", { name: "Add New Organization" }).click();
    await page.getByRole("tab", { name: "Business Hours" }).click();
    await page.getByRole("button", { name: "Add Hours" }).click();
    await page.getByRole("combobox", { name: "Repeat..." }).click();
    await page.getByRole("option", { name: "Every" }).click();
    await page.getByRole("combobox", { name: "Select day..." }).click();
    await page.getByRole("option", { name: "Sun" }).click();
    await page.getByRole("textbox", { name: "Enter opening time..." }).click();
    await page
      .getByRole("textbox", { name: "Enter opening time..." })
      .fill("09:30 AM");
    await page.getByRole("textbox", { name: "Enter closing time..." }).click();
    await page
      .getByRole("textbox", { name: "Enter closing time..." })
      .fill("08:15 AM");
    await expect(
      page.getByText("Closing time must be after opening time", {
        exact: false,
      })
    ).toBeVisible();
  });
  test("Should show error when duplicate business hours added", async ({
    page,
    browserName,
  }) => {
    test.slow(
      browserName === "webkit",
      "Long form flow; webkit needs more than 30s on a busy CI runner"
    );
    await page.getByTestId("menu-button").click();
    await page.getByRole("link", { name: "Add New Organization" }).click();
    await page.getByRole("tab", { name: "Business Hours" }).click();

    //1st row
    await page.getByRole("button", { name: "Add Hours" }).click();
    await page.getByRole("combobox", { name: "Repeat..." }).click();
    await page.getByRole("option", { name: "Every" }).click();
    await page.getByRole("combobox", { name: "Select day..." }).click();
    await page.getByRole("option", { name: "Sun" }).click();
    await page.getByRole("textbox", { name: "Enter opening time..." }).click();
    await page
      .getByRole("textbox", { name: "Enter opening time..." })
      .fill("09:30 AM");
    await page.getByRole("textbox", { name: "Enter closing time..." }).click();
    await page
      .getByRole("textbox", { name: "Enter closing time..." })
      .fill("01:15 PM");

    //2nd row
    await page.getByRole("button", { name: "Add Hours" }).click();
    await page.getByText("Repeat...").click();
    await page.getByRole("option", { name: "Every" }).click();
    await page.getByText("Select day...").click();
    await page.getByRole("option", { name: "Sun" }).click();
    await page
      .getByRole("textbox", { name: "Enter opening time..." })
      .nth(1)
      .click();
    await page
      .getByRole("textbox", { name: "Enter opening time..." })
      .nth(1)
      .fill("09:30 AM");
    await page
      .getByRole("textbox", { name: "Enter closing time..." })
      .nth(1)
      .click();
    await page
      .getByRole("textbox", { name: "Enter closing time..." })
      .nth(1)
      .fill("01:15 PM");

    await expect(
      page.getByText("Duplicate business hours are not allowed", {
        exact: false,
      })
    ).toBeVisible();
  });
});
