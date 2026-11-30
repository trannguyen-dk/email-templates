import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.4 · Rejected
 * Subject: Buy rejected - {Reference ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:103624.
 */
export interface RejectedEmailProps {
  firstName?: string;
  checkerName?: string;
  amount?: string;
  usdAmount?: string;
  token?: string;
  referenceId?: string;
  date?: string;
  accountName?: string;
  reason?: string;
  /** Per-record link behind the button. */
  url?: string;
}

export default function RejectedEmail({
  firstName = "{First Name}",
  checkerName = "{Checker Name}",
  amount = "{Amount}",
  usdAmount = "{USD Amount}",
  token = "{Token}",
  referenceId = "{Reference ID}",
  date = "{Date}",
  accountName = "{Account Name}",
  reason = "{Reason}",
  url = "{url}",
}: RejectedEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>{checkerName} rejected your buy order.</>}
      rows={[
        { label: "Type", value: "Buy" },
        { label: "Amount", value: `${amount} ${token} for ${usdAmount} USD` },
        { label: "From", value: accountName },
        { label: "Reason", value: reason },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Rejected" },
        { label: "Date", value: date },
      ]}
      buttonLabel="View request"
      url={url}
    />
  );
}

RejectedEmail.PreviewProps = {} satisfies RejectedEmailProps;
