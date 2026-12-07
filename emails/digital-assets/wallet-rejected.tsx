import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.20 · Wallet rejected
 * Subject: Wallet Request Not Approved
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 5038:254011.
 */
export interface WalletRejectedEmailProps {
  firstName?: string;
  checkerName?: string;
  walletName?: string;
  shortAddress?: string;
  network?: string;
  reason?: string;
  date?: string;
}

export default function WalletRejectedEmail({
  firstName = "{First Name}",
  checkerName = "{Checker Name}",
  walletName = "{Wallet Name}",
  shortAddress = "{Short Address}",
  network = "{Network}",
  reason = "{Reason}",
  date = "{Date}",
}: WalletRejectedEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>{checkerName} rejected your wallet {walletName}.</>}
      rows={[
        { label: "Wallet", value: `${walletName} ${shortAddress}` },
        { label: "Network", value: network },
        { label: "Reason", value: reason },
        { label: "Date", value: date },
      ]}
    />
  );
}

WalletRejectedEmail.PreviewProps = {} satisfies WalletRejectedEmailProps;
