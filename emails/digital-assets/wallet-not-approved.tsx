import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.21 · Wallet not approved
 * Subject: Wallet Could Not Be Approved
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 5038:254156.
 */
export interface WalletNotApprovedEmailProps {
  firstName?: string;
  walletName?: string;
  shortAddress?: string;
  network?: string;
  date?: string;
}

export default function WalletNotApprovedEmail({
  firstName = "{First Name}",
  walletName = "{Wallet Name}",
  shortAddress = "{Short Address}",
  network = "{Network}",
  date = "{Date}",
}: WalletNotApprovedEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>We couldn’t approve your wallet {walletName}, so you can’t deposit from it or send to it.</>}
      rows={[
        { label: "Wallet", value: `${walletName} ${shortAddress}` },
        { label: "Network", value: network },
        { label: "Date", value: date },
      ]}
    />
  );
}

WalletNotApprovedEmail.PreviewProps = {} satisfies WalletNotApprovedEmailProps;
