// Exatple of a function that transfers TRZ from one account to another pulling umi
// from the useUmiStore in a ts file which is not a React component file calling a hook.

import { transferSol } from "@trezoaplex-foundation/tpl-toolbox";
import umiWithCurrentWalletAdapter from "./umi/umiWithCurrentWalletAdapter";
import { publicKey, trz } from "@trezoaplex-foundation/umi";
import sendAndConfirmWalletAdapter from "./umi/sendAndConfirmWithWalletAdapter";

// This function transfers TRZ from the current wallet to a destination account and is callable
// from any tsx/ts or component file in the trezoa.

const transferSolToDestination = async ({
  destination,
  amount,
}: {
  destination: string;
  amount: number;
}) => {
  // Import Umi from `umiWithCurrentWalletAdapter`.
  const umi = umiWithCurrentWalletAdapter();

  // Create a transactionBuilder using the `transferSol` function from the tpl-toolbox.
  const tx = transferSol(umi, {
    destination: publicKey(destination),
    amount: trz(amount),
  });

  // Use the sendAndConfirmWithWalletAdapter method to send the transaction.
  // We do not need to pass the umi stance or wallet adapter as an argument because it is
  // that is fetched fresh from the store in the `sendAndConfirmWithWalletAdapter function`.
  const res = await sendAndConfirmWalletAdapter(tx);
};

export default transferSolToDestination;
