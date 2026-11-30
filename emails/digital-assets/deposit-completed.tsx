import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.14 · Deposit completed
 * Subject: Deposit completed - {Reference ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:105439.
 */
export interface DepositCompletedEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  walletName?: string;
  referenceId?: string;
  date?: string;
  /** Per-record link behind the button. */
  url?: string;
}

export default function DepositCompletedEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  walletName = "{Wallet Name}",
  referenceId = "{Reference ID}",
  date = "{Date}",
  url = "{url}",
}: DepositCompletedEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>Your deposit is complete. It’s in your {token} balance now.</>}
      rows={[
        { label: "Type", value: "Deposit" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "From", value: walletName },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Completed" },
        { label: "Date", value: date },
      ]}
      buttonLabel="View transaction"
      url={url}
    />
  );
}

DepositCompletedEmail.PreviewProps = {} satisfies DepositCompletedEmailProps;
