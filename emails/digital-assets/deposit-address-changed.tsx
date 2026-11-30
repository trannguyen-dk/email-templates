import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.20 · Deposit address changed
 * Subject: Deposit address changed - {Network}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 4152:69340.
 */
export interface DepositAddressChangedEmailProps {
  firstName?: string;
  date?: string;
  network?: string;
  /** Per-record link behind the button. */
  url?: string;
}

export default function DepositAddressChangedEmail({
  firstName = "{First Name}",
  date = "{Date}",
  network = "{Network}",
  url = "{url}",
}: DepositAddressChangedEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>Your {network} deposit address has changed. Don’t send to your previous one.</>}
      rows={[
        { label: "Network", value: network },
        { label: "Tokens", value: "USDC and USDT" },
        { label: "Date", value: date },
      ]}
      note={<>This email doesn’t include your new address. Copy it from Digital assets after you sign in.</>}
      buttonLabel="View new address"
      url={url}
    />
  );
}

DepositAddressChangedEmail.PreviewProps = {} satisfies DepositAddressChangedEmailProps;
