import type { TestData } from "./types.js";

export async function getTestData(): Promise<TestData> {
  return {
    message: "Hello from test!",
  };
}
