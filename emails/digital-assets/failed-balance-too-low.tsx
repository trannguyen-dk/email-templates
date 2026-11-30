import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.7 · Failed: balance too low
 * Subject: Buy failed - {Reference ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:104164.
 */
export interface FailedBalanceTooLowEmailProps {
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

export default function FailedBalanceTooLowEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  usdAmount = "{USD Amount}",
  token = "{Token}",
  referenceId = "{Reference ID}",
  date = "{Date}",
  accountName = "{Account Name}",
  url = "{url}",
}: FailedBalanceTooLowEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>Your buy order failed. Your account’s available balance doesn’t cover this amount.</>}
      rows={[
        { label: "Type", value: "Buy" },
        { label: "Amount", value: `${amount} ${token} for ${usdAmount} USD` },
        { label: "From", value: accountName },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Failed" },
        { label: "Date", value: date },
      ]}
      buttonLabel="View transaction"
      url={url}
    />
  );
}

FailedBalanceTooLowEmail.PreviewProps = {} satisfies FailedBalanceTooLowEmailProps;
