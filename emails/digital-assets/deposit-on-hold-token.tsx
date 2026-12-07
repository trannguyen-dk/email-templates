import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.11 · On hold: token
 * Subject: Digital Asset Deposit Under Review
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:105793.
 */
export interface DepositOnHoldTokenEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  senderAddress?: string;
  referenceId?: string;
  date?: string;
}

export default function DepositOnHoldTokenEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  senderAddress = "{Sender Address}",
  referenceId = "{Reference ID}",
  date = "{Date}",
}: DepositOnHoldTokenEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>Unsupported token received. Our team is reviewing it.</>}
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

DepositOnHoldTokenEmail.PreviewProps = {} satisfies DepositOnHoldTokenEmailProps;
