import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.8 · Cancel needs approval
 * Subject: Action Required: Withdrawal Cancel Request Pending Your Approval
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:104881.
 */
export interface CancelNeedsApprovalEmailProps {
  firstName?: string;
  requesterName?: string;
  amount?: string;
  token?: string;
  walletName?: string;
  shortAddress?: string;
  fee?: string;
  taskId?: string;
  date?: string;
}

export default function CancelNeedsApprovalEmail({
  firstName = "{First Name}",
  requesterName = "{Requester Name}",
  amount = "{Amount}",
  token = "{Token}",
  walletName = "{Wallet Name}",
  shortAddress = "{Short Address}",
  fee = "{Fee}",
  taskId = "{Task ID}",
  date = "{Date}",
}: CancelNeedsApprovalEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>{requesterName} asked to cancel an own wallet transfer that’s waiting to be sent.</>}
      rows={[
        { label: "Type", value: "Own wallet" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "To", value: `${walletName} ${shortAddress}` },
        { label: "Fee", value: `${fee} ${token}` },
        { label: "Task ID", value: taskId },
        { label: "Status", value: "Cancel requested" },
        { label: "Date", value: date },
      ]}
    />
  );
}

CancelNeedsApprovalEmail.PreviewProps = {} satisfies CancelNeedsApprovalEmailProps;
