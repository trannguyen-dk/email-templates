import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.5 · Cancelled
 * Subject: Transfer cancelled - {Reference ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:103810.
 */
export interface CancelledEmailProps {
  firstName?: string;
  makerName?: string;
  amount?: string;
  token?: string;
  referenceId?: string;
  date?: string;
  companyName?: string;
  /** Per-record link behind the button. */
  url?: string;
}

export default function CancelledEmail({
  firstName = "{First Name}",
  makerName = "{Maker Name}",
  amount = "{Amount}",
  token = "{Token}",
  referenceId = "{Reference ID}",
  date = "{Date}",
  companyName = "{Company Name}",
  url = "{url}",
}: CancelledEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>{makerName} cancelled this transfer before it was approved.</>}
      rows={[
        { label: "Type", value: "DK client" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "To", value: companyName },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Cancelled" },
        { label: "Date", value: date },
      ]}
      buttonLabel="View request"
      url={url}
    />
  );
}

CancelledEmail.PreviewProps = {} satisfies CancelledEmailProps;
