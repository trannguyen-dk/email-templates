import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.5 · Failed: compliance
 * Subject: Buy Order Could Not Be Completed
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:104341.
 */
export interface FailedComplianceEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  usdAmount?: string;
  accountName?: string;
  referenceId?: string;
  date?: string;
}

export default function FailedComplianceEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  usdAmount = "{USD Amount}",
  accountName = "{Account Name}",
  referenceId = "{Reference ID}",
  date = "{Date}",
}: FailedComplianceEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>Your buy order failed. Your balance hasn’t changed.</>}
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

FailedComplianceEmail.PreviewProps = {} satisfies FailedComplianceEmailProps;
