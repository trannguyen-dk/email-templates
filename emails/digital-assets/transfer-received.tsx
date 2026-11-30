import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.19 · Transfer received
 * Subject: Transfer received - {Reference ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:106324.
 */
export interface TransferReceivedEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  referenceId?: string;
  date?: string;
  companyName?: string;
  senderCompany?: string;
  /** Per-record link behind the button. */
  url?: string;
}

export default function TransferReceivedEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  referenceId = "{Reference ID}",
  date = "{Date}",
  companyName = "{Company Name}",
  senderCompany = "{Sender Company}",
  url = "{url}",
}: TransferReceivedEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>{senderCompany} sent you a transfer. It’s in your {token} balance now.</>}
      rows={[
        { label: "Type", value: "DK client" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "From", value: companyName },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Completed" },
        { label: "Date", value: date },
      ]}
      buttonLabel="View transaction"
      url={url}
    />
  );
}

TransferReceivedEmail.PreviewProps = {} satisfies TransferReceivedEmailProps;
