import { createTestHarness } from "wrangler";

export function createCourseWorker(instructorPassword = "") {
  return createTestHarness({
    workers: [{
      configPath: new URL("../dist/server/wrangler.json", import.meta.url),
      secrets: { INSTRUCTOR_PASSWORD: instructorPassword },
    }],
  });
}
