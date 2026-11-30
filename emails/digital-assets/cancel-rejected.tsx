import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.13 · Cancel rejected
 * Subject: Own wallet transfer cancel rejected - {Reference ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:105253.
 */
export interface CancelRejectedEmailProps {
  firstName?: string;
  checkerName?: string;
  amount?: string;
  token?: string;
  walletName?: string;
  fee?: string;
  referenceId?: string;
  date?: string;
  /** Per-record link behind the button. */
  url?: string;
}

export default function CancelRejectedEmail({
  firstName = "{First Name}",
  checkerName = "{Checker Name}",
  amount = "{Amount}",
  token = "{Token}",
  walletName = "{Wallet Name}",
  fee = "{Fee}",
  referenceId = "{Reference ID}",
  date = "{Date}",
  url = "{url}",
}: CancelRejectedEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>{checkerName} rejected the cancel. The transfer goes ahead.</>}
      rows={[
        { label: "Type", value: "Own wallet" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "To", value: walletName },
        { label: "Fee", value: `${fee} ${token}` },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Processing" },
        { label: "Date", value: date },
      ]}
      buttonLabel="View request"
      url={url}
    />
  );
}

CancelRejectedEmail.PreviewProps = {} satisfies CancelRejectedEmailProps;
