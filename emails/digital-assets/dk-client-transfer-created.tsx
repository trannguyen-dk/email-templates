import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.17 · DK client transfer created
 * Subject: Transfer Request Created
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 5264:42239.
 */
export interface DkClientTransferCreatedEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  companyName?: string;
  taskId?: string;
  date?: string;
}

export default function DkClientTransferCreatedEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  companyName = "{Company Name}",
  taskId = "{Task ID}",
  date = "{Date}",
}: DkClientTransferCreatedEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>You sent a transfer. It needs approval before we send it.</>}
      rows={[
        { label: "Type", value: "DK client" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "To", value: companyName },
        { label: "Task ID", value: taskId },
        { label: "Status", value: "Pending" },
        { label: "Date", value: date },
      ]}
    />
  );
}

DkClientTransferCreatedEmail.PreviewProps = {} satisfies DkClientTransferCreatedEmailProps;
