import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.15 · On hold: wallet
 * Subject: Deposit on hold - {Reference ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:105616.
 */
export interface DepositOnHoldWalletEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  referenceId?: string;
  date?: string;
  senderAddress?: string;
  /** Per-record link behind the button. */
  url?: string;
}

export default function DepositOnHoldWalletEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  referenceId = "{Reference ID}",
  date = "{Date}",
  senderAddress = "{Sender Address}",
  url = "{url}",
}: DepositOnHoldWalletEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>We received a deposit from a wallet that isn’t in your approved list. Our team is reviewing it.</>}
      rows={[
        { label: "Type", value: "Deposit" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "From", value: senderAddress },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "On hold" },
        { label: "Date", value: date },
      ]}
      buttonLabel="View transaction"
      url={url}
    />
  );
}

DepositOnHoldWalletEmail.PreviewProps = {} satisfies DepositOnHoldWalletEmailProps;
