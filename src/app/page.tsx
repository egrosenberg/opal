"use client";

import { Button } from "@cerberus/react";
import { useMutation } from "./api";
import { svcTest } from "./api/test";

export default function Page() {
  const { service } = useMutation(svcTest);

  return (
    <Button onClick={() => service({})}>
      Pres me to insert something into the db
    </Button>
  );
}
