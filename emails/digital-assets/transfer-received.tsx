import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.14 · Transfer received
 * Subject: Digital Assets Received
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:106324.
 */
export interface TransferReceivedEmailProps {
  firstName?: string;
  senderCompany?: string;
  token?: string;
  amount?: string;
  companyName?: string;
  referenceId?: string;
  date?: string;
}

export default function TransferReceivedEmail({
  firstName = "{First Name}",
  senderCompany = "{Sender Company}",
  token = "{Token}",
  amount = "{Amount}",
  companyName = "{Company Name}",
  referenceId = "{Reference ID}",
  date = "{Date}",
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
    />
  );
}

TransferReceivedEmail.PreviewProps = {} satisfies TransferReceivedEmailProps;
