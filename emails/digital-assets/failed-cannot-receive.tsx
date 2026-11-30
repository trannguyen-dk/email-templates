import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.10 · Failed: can’t receive
 * Subject: Transfer failed - {Reference ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:104704.
 */
export interface FailedCannotReceiveEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  referenceId?: string;
  date?: string;
  companyName?: string;
  /** Per-record link behind the button. */
  url?: string;
}

export default function FailedCannotReceiveEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  referenceId = "{Reference ID}",
  date = "{Date}",
  companyName = "{Company Name}",
  url = "{url}",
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
      buttonLabel="View transaction"
      url={url}
    />
  );
}

FailedCannotReceiveEmail.PreviewProps = {} satisfies FailedCannotReceiveEmailProps;
