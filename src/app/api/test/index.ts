import type { ServiceMetaFn } from "..";

const route = "api/test";

export const svcTest: ServiceMetaFn<
  (options: unknown | undefined) => unknown
> = () => ({
  method: "POST",
  route,
  name: "test",
});

export const svcFadeOut: ServiceMetaFn<
  (options: unknown | undefined) => unknown
> = () => ({
  method: "POST",
  route,
  name: "fade-out",
});
