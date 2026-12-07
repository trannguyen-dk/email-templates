import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.3 · Completed
 * Subject: Sell Order Completed
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:103987.
 */
export interface CompletedEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  usdAmount?: string;
  accountName?: string;
  referenceId?: string;
  date?: string;
}

export default function CompletedEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  usdAmount = "{USD Amount}",
  accountName = "{Account Name}",
  referenceId = "{Reference ID}",
  date = "{Date}",
}: CompletedEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>Your sell order is complete.</>}
      rows={[
        { label: "Type", value: "Sell" },
        { label: "Amount", value: `${amount} ${token} for ${usdAmount} USD` },
        { label: "To", value: accountName },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Completed" },
        { label: "Date", value: date },
      ]}
    />
  );
}

CompletedEmail.PreviewProps = {} satisfies CompletedEmailProps;
