import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.18 · Wallet needs your approval
 * Subject: Action Required: Wallet Request Pending Your Approval
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 5038:253715.
 */
export interface WalletNeedsYourApprovalEmailProps {
  firstName?: string;
  makerName?: string;
  walletName?: string;
  shortAddress?: string;
  network?: string;
  date?: string;
}

export default function WalletNeedsYourApprovalEmail({
  firstName = "{First Name}",
  makerName = "{Maker Name}",
  walletName = "{Wallet Name}",
  shortAddress = "{Short Address}",
  network = "{Network}",
  date = "{Date}",
}: WalletNeedsYourApprovalEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>{makerName} added a wallet. It needs your approval.</>}
      rows={[
        { label: "Wallet", value: `${walletName} ${shortAddress}` },
        { label: "Network", value: network },
        { label: "Date", value: date },
      ]}
    />
  );
}

WalletNeedsYourApprovalEmail.PreviewProps = {} satisfies WalletNeedsYourApprovalEmailProps;
