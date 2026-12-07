import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.12 · Returned: to sender
 * Subject: Digital Asset Deposit Returned
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:105970.
 */
export interface DepositReturnedToSenderEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  senderAddress?: string;
  referenceId?: string;
  date?: string;
}

export default function DepositReturnedToSenderEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  senderAddress = "{Sender Address}",
  referenceId = "{Reference ID}",
  date = "{Date}",
}: DepositReturnedToSenderEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>We sent this deposit back to the wallet it came from.</>}
      rows={[
        { label: "Type", value: "Deposit" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "To", value: senderAddress },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Returned to sender" },
        { label: "Date", value: date },
      ]}
    />
  );
}

DepositReturnedToSenderEmail.PreviewProps = {} satisfies DepositReturnedToSenderEmailProps;
