import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.11 · Cancel needs approval
 * Subject: Own wallet transfer cancel needs your approval - {Task ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:104881.
 */
export interface CancelNeedsApprovalEmailProps {
  firstName?: string;
  requesterName?: string;
  amount?: string;
  token?: string;
  walletName?: string;
  fee?: string;
  taskId?: string;
  date?: string;
  /** Per-record link behind the button. */
  url?: string;
}

export default function CancelNeedsApprovalEmail({
  firstName = "{First Name}",
  requesterName = "{Requester Name}",
  amount = "{Amount}",
  token = "{Token}",
  walletName = "{Wallet Name}",
  fee = "{Fee}",
  taskId = "{Task ID}",
  date = "{Date}",
  url = "{url}",
}: CancelNeedsApprovalEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>{requesterName} asked to cancel an own wallet transfer that’s waiting to be sent.</>}
      rows={[
        { label: "Type", value: "Own wallet" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "To", value: walletName },
        { label: "Fee", value: `${fee} ${token}` },
        { label: "Task ID", value: taskId },
        { label: "Status", value: "Cancel requested" },
        { label: "Date", value: date },
      ]}
      buttonLabel="Review request"
      url={url}
    />
  );
}

CancelNeedsApprovalEmail.PreviewProps = {} satisfies CancelNeedsApprovalEmailProps;
