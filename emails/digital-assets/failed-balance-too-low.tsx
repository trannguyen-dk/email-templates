import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.4 · Failed: balance too low
 * Subject: Buy Order Could Not Be Completed
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:104164.
 */
export interface FailedBalanceTooLowEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  usdAmount?: string;
  accountName?: string;
  referenceId?: string;
  date?: string;
}

export default function FailedBalanceTooLowEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  usdAmount = "{USD Amount}",
  accountName = "{Account Name}",
  referenceId = "{Reference ID}",
  date = "{Date}",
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
    />
  );
}

FailedBalanceTooLowEmail.PreviewProps = {} satisfies FailedBalanceTooLowEmailProps;
