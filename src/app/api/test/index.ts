import type { ServiceMetaFn } from "..";

export const svcTest: ServiceMetaFn<(options: unknown) => unknown> = () => ({
  method: "GET",
  route: "api/test",
  name: "test",
});
