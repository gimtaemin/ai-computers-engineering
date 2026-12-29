import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 11, 16, 12));
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "2026년 12월" }),
  ).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
});
for (const width of [1280, 390, 320]) {
  test("테마 및 접근성 " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    for (const colorScheme of ["light", "dark"] as const) {
      await page.emulateMedia({ colorScheme });
      await expect(page.locator("html")).toHaveAttribute(
        "data-seed-user-color-scheme",
        colorScheme,
      );
      await expect(page.locator("body")).toHaveCSS(
        "background-color",
        colorScheme === "light" ? "rgb(245, 247, 250)" : "rgb(16, 20, 28)",
      );
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);

      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect
        .soft(
          violations.map((v) => [
            v.id,
            v.nodes.map((n) => [n.target, n.failureSummary]),
          ]),
        )
        .toEqual([]);
    }
  });
}
test("월 이동과 일정 구분", async ({ page }) => {
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  await button("학과").click();
  await expect(page.locator(".agenda li")).toHaveCount(5);
  await button("전체").click();
  await button("다음 달").click();
  await expect(page.locator(".agenda").getByText("새해 첫날")).toBeVisible();
  await button("다음 달").click();
  await expect(button("다음 달")).toBeDisabled();
  for (let i = 0; i < 12; i++) await button("이전 달").click();
  await expect(button("이전 달")).toBeDisabled();
  for (let i = 0; i < 3; i++) await button("다음 달").click();
  await expect(page.locator(".agenda")).toContainText("학생지도 및 상담주간");
});
test("메뉴 탐색", async ({ page }) => {
  const meal = page.getByRole("button", { name: "밥약 매칭" });
  await meal.hover();
  await expect(page.getByText("교과목 시간표")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByText("교과목 시간표")).toBeHidden();
  await page.setViewportSize({ width: 375, height: 740 });
  await page.reload();
  const toggle = page.getByRole("button", { name: "전체 메뉴" });
  await expect(toggle).toBeVisible();
  await toggle.press("Enter");
  await expect(meal).toBeVisible();
  await meal.press("Space");
  await expect(page.getByText("교과목 시간표")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(meal).toBeHidden();
});
