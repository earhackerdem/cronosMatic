import { expect, test } from "@playwright/test"
import { createUser } from "./utils/privateApi"
import { randomEmail, randomPassword } from "./utils/random"
import { logInUser } from "./utils/user"

const CATALOG_PATH = "/admin/catalogs/movements"

const randomName = () => `Movement ${Math.random().toString(36).substring(7)}`

// The default project storage state is authenticated as the FIRST_SUPERUSER,
// so these tests exercise the superuser catalog-admin flow (AC1-AC5 / 5.1, 5.2).
test.describe("Catalog management (superuser)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(CATALOG_PATH)
  })

  test("Catalog page is accessible and shows correct title", async ({
    page,
  }) => {
    await expect(page.getByRole("heading", { name: "Movements" })).toBeVisible()
    await expect(page.getByText("Manage watch movement types")).toBeVisible()
    await expect(
      page.getByRole("button", { name: "Add Movement" }),
    ).toBeVisible()
  })

  test("Create a new record successfully", async ({ page }) => {
    const name = randomName()

    await page.getByRole("button", { name: "Add Movement" }).click()
    await page.getByLabel("Name").fill(name)
    await page.getByLabel("Description").fill("Automatic")
    await page.getByRole("button", { name: "Save" }).click()

    await expect(page.getByText("Movement created successfully")).toBeVisible()
    await expect(page.getByText(name)).toBeVisible()
  })

  test("Name is required (validation blocks submit)", async ({ page }) => {
    await page.getByRole("button", { name: "Add Movement" }).click()
    await page.getByLabel("Name").fill("")
    await page.getByLabel("Name").blur()

    await expect(page.getByText("Name is required")).toBeVisible()
  })

  test("Name longer than 255 chars is rejected", async ({ page }) => {
    await page.getByRole("button", { name: "Add Movement" }).click()
    await page.getByLabel("Name").fill("a".repeat(256))
    await page.getByLabel("Name").blur()

    await expect(
      page.getByText("Name must be 255 characters or fewer"),
    ).toBeVisible()
  })

  test.describe("Edit and Delete", () => {
    let name: string

    test.beforeEach(async ({ page }) => {
      name = randomName()
      await page.getByRole("button", { name: "Add Movement" }).click()
      await page.getByLabel("Name").fill(name)
      await page.getByRole("button", { name: "Save" }).click()
      await expect(
        page.getByText("Movement created successfully"),
      ).toBeVisible()
      await expect(page.getByRole("dialog")).not.toBeVisible()
    })

    test("Edit a record successfully", async ({ page }) => {
      const row = page.getByRole("row").filter({ hasText: name })
      await row.getByRole("button").last().click()
      await page.getByRole("menuitem", { name: "Edit Movement" }).click()

      const updated = randomName()
      await page.getByLabel("Name").fill(updated)
      await page.getByRole("button", { name: "Save" }).click()

      await expect(
        page.getByText("Movement updated successfully"),
      ).toBeVisible()
      await expect(page.getByText(updated)).toBeVisible()
    })

    test("Delete a record after confirmation", async ({ page }) => {
      const row = page.getByRole("row").filter({ hasText: name })
      await row.getByRole("button").last().click()
      await page.getByRole("menuitem", { name: "Delete Movement" }).click()

      await page.getByRole("button", { name: "Delete" }).click()

      await expect(
        page.getByText("The movement was deleted successfully"),
      ).toBeVisible()
      await expect(page.getByText(name)).not.toBeVisible()
    })
  })
})

// Non-superuser must be redirected away and must not see catalog navigation (5.3).
test.describe("Catalog access control (non-superuser)", () => {
  test.use({ storageState: { cookies: [], origins: [] } })

  test("Non-superuser is redirected from catalog route", async ({ page }) => {
    const email = randomEmail()
    const password = randomPassword()
    await createUser({ email, password })
    await logInUser(page, email, password)

    await page.goto(CATALOG_PATH)

    await expect(page).toHaveURL("/")
    await expect(page.getByRole("link", { name: "Movements" })).toHaveCount(0)
  })
})
