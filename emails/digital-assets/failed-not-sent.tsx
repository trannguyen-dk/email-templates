import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.9 · Failed: not sent
 * Subject: Own wallet transfer failed - {Reference ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:104518.
 */
export interface FailedNotSentEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  walletName?: string;
  fee?: string;
  referenceId?: string;
  date?: string;
  /** Per-record link behind the button. */
  url?: string;
}

export default function FailedNotSentEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  walletName = "{Wallet Name}",
  fee = "{Fee}",
  referenceId = "{Reference ID}",
  date = "{Date}",
  url = "{url}",
}: FailedNotSentEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>Your own wallet transfer failed. Your balance hasn’t changed.</>}
      rows={[
        { label: "Type", value: "Own wallet" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "To", value: walletName },
        { label: "Fee", value: `${fee} ${token}` },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Failed" },
        { label: "Date", value: date },
      ]}
      buttonLabel="View transaction"
      url={url}
    />
  );
}

FailedNotSentEmail.PreviewProps = {} satisfies FailedNotSentEmailProps;
