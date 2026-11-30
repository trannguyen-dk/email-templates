import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.6 · Completed
 * Subject: Sell completed - {Reference ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:103987.
 */
export interface CompletedEmailProps {
  firstName?: string;
  amount?: string;
  usdAmount?: string;
  token?: string;
  referenceId?: string;
  date?: string;
  accountName?: string;
  /** Per-record link behind the button. */
  url?: string;
}

export default function CompletedEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  usdAmount = "{USD Amount}",
  token = "{Token}",
  referenceId = "{Reference ID}",
  date = "{Date}",
  accountName = "{Account Name}",
  url = "{url}",
}: CompletedEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>Your sell order is complete.</>}
      rows={[
        { label: "Type", value: "Sell" },
        { label: "Amount", value: `${amount} ${token} for ${usdAmount} USD` },
        { label: "To", value: accountName },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Completed" },
        { label: "Date", value: date },
      ]}
      buttonLabel="View transaction"
      url={url}
    />
  );
}

CompletedEmail.PreviewProps = {} satisfies CompletedEmailProps;
