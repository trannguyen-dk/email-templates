import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.2 · Needs your approval
 * Subject: Own wallet transfer needs your approval - {Task ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3917:147630.
 */
export interface NeedsYourApprovalEmailProps {
  firstName?: string;
  makerName?: string;
  amount?: string;
  token?: string;
  walletName?: string;
  fee?: string;
  taskId?: string;
  date?: string;
  /** Per-record link behind the button. */
  url?: string;
}

export default function NeedsYourApprovalEmail({
  firstName = "{First Name}",
  makerName = "{Maker Name}",
  amount = "{Amount}",
  token = "{Token}",
  walletName = "{Wallet Name}",
  fee = "{Fee}",
  taskId = "{Task ID}",
  date = "{Date}",
  url = "{url}",
}: NeedsYourApprovalEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>{makerName} sent an own wallet transfer for your approval.</>}
      rows={[
        { label: "Type", value: "Own wallet" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "To", value: walletName },
        { label: "Fee", value: `${fee} ${token}` },
        { label: "Task ID", value: taskId },
        { label: "Status", value: "Pending" },
        { label: "Date", value: date },
      ]}
      buttonLabel="Review request"
      url={url}
    />
  );
}

NeedsYourApprovalEmail.PreviewProps = {} satisfies NeedsYourApprovalEmailProps;
