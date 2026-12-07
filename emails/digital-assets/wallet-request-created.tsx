import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.24 · Wallet request created
 * Subject: Wallet Request Created
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 5099:42037.
 */
export interface WalletRequestCreatedEmailProps {
  firstName?: string;
  walletName?: string;
  shortAddress?: string;
  network?: string;
  date?: string;
}

export default function WalletRequestCreatedEmail({
  firstName = "{First Name}",
  walletName = "{Wallet Name}",
  shortAddress = "{Short Address}",
  network = "{Network}",
  date = "{Date}",
}: WalletRequestCreatedEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>You added the wallet {walletName}. It needs approval before you can use it.</>}
      rows={[
        { label: "Wallet", value: `${walletName} ${shortAddress}` },
        { label: "Network", value: network },
        { label: "Date", value: date },
      ]}
    />
  );
}

WalletRequestCreatedEmail.PreviewProps = {} satisfies WalletRequestCreatedEmailProps;
