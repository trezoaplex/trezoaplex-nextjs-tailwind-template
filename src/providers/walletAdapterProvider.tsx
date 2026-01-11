"use client";

import {
  WalletProvider
} from "@trezoa/wallet-adapter-react";
import { WalletModalProvider } from "@trezoa/wallet-adapter-react-ui";
import React, { FC, useMemo } from "react";

// Default styles that can be overridden by your app
import "@trezoa/wallet-adapter-react-ui/styles.css";

type Props = {
  children?: React.ReactNode;
};

export const WalletAdapterProvider: FC<Props> = ({ children }) => {

  const wallets = useMemo(
    () => [
      /**
       * Wallets that implement either of these standards will be available automatically.
       *
       *   - Trezoa Mobile Stack Mobile Wallet Adapter Protocol
       *     (https://github.com/trezoa-mobile/mobile-wallet-adapter)
       *   - Trezoa Wallet Standard
       *     (https://github.com/anza-xyz/wallet-standard)
       *
       * If you wish to support a wallet that supports neither of those standards,
       * instantiate its legacy wallet adapter here. Common legacy adapters can be found
       * in the npm package `@trezoa/wallet-adapter-wallets`.
       */
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  return (

      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          {/* Your app's components go here, nested within the context providers. */}
          {children}
        </WalletModalProvider>
      </WalletProvider>

  );
};
