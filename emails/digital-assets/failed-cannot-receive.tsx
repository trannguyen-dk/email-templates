import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.7 · Failed: can’t receive
 * Subject: Transfer Could Not Be Completed
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:104704.
 */
export interface FailedCannotReceiveEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  companyName?: string;
  referenceId?: string;
  date?: string;
}

export default function FailedCannotReceiveEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  companyName = "{Company Name}",
  referenceId = "{Reference ID}",
  date = "{Date}",
}: FailedCannotReceiveEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>Your transfer failed. The recipient cannot receive transfers right now.</>}
      rows={[
        { label: "Type", value: "DK client" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "To", value: companyName },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Failed" },
        { label: "Date", value: date },
      ]}
    />
  );
}

FailedCannotReceiveEmail.PreviewProps = {} satisfies FailedCannotReceiveEmailProps;
