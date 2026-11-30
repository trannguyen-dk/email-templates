import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.3 · Approved
 * Subject: Own wallet transfer approved - {Reference ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:103438.
 */
export interface ApprovedEmailProps {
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

export default function ApprovedEmail({
  firstName = "{First Name}",
  checkerName = "{Checker Name}",
  amount = "{Amount}",
  token = "{Token}",
  walletName = "{Wallet Name}",
  fee = "{Fee}",
  referenceId = "{Reference ID}",
  date = "{Date}",
  url = "{url}",
}: ApprovedEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>{checkerName} approved your own wallet transfer. We’re processing it now.</>}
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

ApprovedEmail.PreviewProps = {} satisfies ApprovedEmailProps;
