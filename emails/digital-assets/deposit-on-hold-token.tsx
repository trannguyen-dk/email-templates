import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.16 · On hold: token
 * Subject: Deposit on hold - {Reference ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:105793.
 */
export interface DepositOnHoldTokenEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  referenceId?: string;
  date?: string;
  senderAddress?: string;
  /** Per-record link behind the button. */
  url?: string;
}

export default function DepositOnHoldTokenEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  referenceId = "{Reference ID}",
  date = "{Date}",
  senderAddress = "{Sender Address}",
  url = "{url}",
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
      buttonLabel="View transaction"
      url={url}
    />
  );
}

DepositOnHoldTokenEmail.PreviewProps = {} satisfies DepositOnHoldTokenEmailProps;
