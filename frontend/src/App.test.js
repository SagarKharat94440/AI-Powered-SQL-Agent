import {
  API_BASE_URL,
  clearTokens,
  getRefreshToken,
  getToken,
  saveTokens,
} from "./utils/api";

test("stores and clears authentication tokens", () => {
  saveTokens("access-token", "refresh-token");

  expect(getToken()).toBe("access-token");
  expect(getRefreshToken()).toBe("refresh-token");

  clearTokens();

  expect(getToken()).toBeNull();
  expect(getRefreshToken()).toBeNull();
});

test("uses the configured API base URL", () => {
  expect(API_BASE_URL).toMatch(/^https?:\/\//);
});
