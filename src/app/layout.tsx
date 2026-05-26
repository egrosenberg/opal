import { Poppins, Recursive } from "next/font/google";
import { css, cx } from "styled-system/css";
import CerberusConfig from "../context/cerberus-config";

import "./globals.css";
import type { LayoutRoutes } from ".next/dev/types/routes";
import { cerberus, NotificationCenter, ThemeProvider } from "@cerberus/react";
import { IbmPlexMono, IbmPlexSans, IbmPlexSerif, UncialAntiqua } from "./fonts";
import type { Metadata } from "next";
import { Suspense } from "react";
import { CookiesProvider } from "next-client-cookies/server";

export const metadata: Metadata = {
  title: "Opal",
  description: "Music",
};

export default async function RootLayout(props: LayoutProps<LayoutRoutes>) {
  return (
    <html
      className={cx(
        IbmPlexSerif.variable,
        IbmPlexMono.variable,
        UncialAntiqua.variable,
        IbmPlexSans.variable,
      )}
      data-panda-theme="acheron"
      data-color-mode="dark"
      lang="en"
    >
      <body
        className={css({
          w: "100vw",
          h: "100vh",
          bgGradient: "to-br",
          gradientFrom: "page.surface.initial",
          gradientTo: "page.surface.100",
        })}
      >
        <CerberusConfig>
          <Suspense>
            <CookiesProvider>
              <ThemeProvider defaultTheme="acheron" defaultColorMode={"dark"}>
                <cerberus.main
                  role="main"
                  css={{
                    h: "full",
                    w: "full",
                    px: "lg",
                    maxW: "full",
                    maxH: "full",
                  }}
                >
                  {props.children}
                  <NotificationCenter />
                </cerberus.main>
              </ThemeProvider>
            </CookiesProvider>
          </Suspense>
        </CerberusConfig>
      </body>
    </html>
  );
}
