import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.19 · Wallet approved
 * Subject: Wallet Approved
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 5038:253866.
 */
export interface WalletApprovedEmailProps {
  firstName?: string;
  walletName?: string;
  shortAddress?: string;
  network?: string;
  date?: string;
}

export default function WalletApprovedEmail({
  firstName = "{First Name}",
  walletName = "{Wallet Name}",
  shortAddress = "{Short Address}",
  network = "{Network}",
  date = "{Date}",
}: WalletApprovedEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>Your wallet {walletName} is approved. You can now deposit from it and send to it.</>}
      rows={[
        { label: "Wallet", value: `${walletName} ${shortAddress}` },
        { label: "Network", value: network },
        { label: "Date", value: date },
      ]}
    />
  );
}

WalletApprovedEmail.PreviewProps = {} satisfies WalletApprovedEmailProps;
