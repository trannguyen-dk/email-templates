import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.17 · Returned: to sender
 * Subject: Deposit returned - {Reference ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:105970.
 */
export interface DepositReturnedToSenderEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  referenceId?: string;
  date?: string;
  senderAddress?: string;
  /** Per-record link behind the button. */
  url?: string;
}

export default function DepositReturnedToSenderEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  referenceId = "{Reference ID}",
  date = "{Date}",
  senderAddress = "{Sender Address}",
  url = "{url}",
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
      buttonLabel="View transaction"
      url={url}
    />
  );
}

DepositReturnedToSenderEmail.PreviewProps = {} satisfies DepositReturnedToSenderEmailProps;
