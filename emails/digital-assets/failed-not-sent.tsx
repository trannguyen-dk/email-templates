import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.6 · Failed: not sent
 * Subject: Withdrawal Could Not Be Completed
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:104518.
 */
export interface FailedNotSentEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  walletName?: string;
  shortAddress?: string;
  fee?: string;
  referenceId?: string;
  date?: string;
}

export default function FailedNotSentEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  walletName = "{Wallet Name}",
  shortAddress = "{Short Address}",
  fee = "{Fee}",
  referenceId = "{Reference ID}",
  date = "{Date}",
}: FailedNotSentEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>Your own wallet transfer failed. Your balance hasn’t changed.</>}
      rows={[
        { label: "Type", value: "Own wallet" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "To", value: `${walletName} ${shortAddress}` },
        { label: "Fee", value: `${fee} ${token}` },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Failed" },
        { label: "Date", value: date },
      ]}
    />
  );
}

FailedNotSentEmail.PreviewProps = {} satisfies FailedNotSentEmailProps;
