import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.12 · Cancelled after approval
 * Subject: Own wallet transfer cancelled - {Reference ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:105067.
 */
export interface CancelledAfterApprovalEmailProps {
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

export default function CancelledAfterApprovalEmail({
  firstName = "{First Name}",
  checkerName = "{Checker Name}",
  amount = "{Amount}",
  token = "{Token}",
  walletName = "{Wallet Name}",
  fee = "{Fee}",
  referenceId = "{Reference ID}",
  date = "{Date}",
  url = "{url}",
}: CancelledAfterApprovalEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>{checkerName} approved the cancel. The amount on hold is available again.</>}
      rows={[
        { label: "Type", value: "Own wallet" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "To", value: walletName },
        { label: "Fee", value: `${fee} ${token}` },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Cancelled" },
        { label: "Date", value: date },
      ]}
      buttonLabel="View request"
      url={url}
    />
  );
}

CancelledAfterApprovalEmail.PreviewProps = {} satisfies CancelledAfterApprovalEmailProps;
