import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.22 · Verify your wallet
 * Subject: Action Required: Verify Your Digital Asset Wallet in CIB
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 5099:41801.
 */
export interface VerifyYourWalletEmailProps {
  firstName?: string;
  walletName?: string;
  shortAddress?: string;
  network?: string;
  date?: string;
}

export default function VerifyYourWalletEmail({
  firstName = "{First Name}",
  walletName = "{Wallet Name}",
  shortAddress = "{Short Address}",
  network = "{Network}",
  date = "{Date}",
}: VerifyYourWalletEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>Your wallet is ready to verify. Sign in to CIB, go to Digital assets {">"} Wallets and select Verify wallet.</>}
      rows={[
        { label: "Wallet", value: `${walletName} ${shortAddress}` },
        { label: "Network", value: network },
        { label: "Date", value: date },
      ]}
    />
  );
}

VerifyYourWalletEmail.PreviewProps = {} satisfies VerifyYourWalletEmailProps;
