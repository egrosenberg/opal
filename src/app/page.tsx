"use client";

import { Button } from "@cerberus/react";
import { useMutation } from "./api";
import { svcFadeOut, svcTest } from "./api/test";

export default function Page() {
  const { service: play } = useMutation(svcTest);
  const { service: fadeOut } = useMutation(svcFadeOut);

  return (
    <>
      <Button onClick={() => play()}>Play</Button>
      <Button onClick={() => fadeOut()}>Fade out</Button>
    </>
  );
}
