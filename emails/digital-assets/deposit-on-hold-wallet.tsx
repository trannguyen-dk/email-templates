import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.10 · On hold: wallet
 * Subject: Digital Asset Deposit Under Review
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:105616.
 */
export interface DepositOnHoldWalletEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  senderAddress?: string;
  referenceId?: string;
  date?: string;
}

export default function DepositOnHoldWalletEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  senderAddress = "{Sender Address}",
  referenceId = "{Reference ID}",
  date = "{Date}",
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
    />
  );
}

DepositOnHoldWalletEmail.PreviewProps = {} satisfies DepositOnHoldWalletEmailProps;
