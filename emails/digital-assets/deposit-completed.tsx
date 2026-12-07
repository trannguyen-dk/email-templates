import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.9 · Deposit completed
 * Subject: Digital Asset Deposit Credited
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:105439.
 */
export interface DepositCompletedEmailProps {
  firstName?: string;
  token?: string;
  amount?: string;
  walletName?: string;
  shortAddress?: string;
  referenceId?: string;
  date?: string;
}

export default function DepositCompletedEmail({
  firstName = "{First Name}",
  token = "{Token}",
  amount = "{Amount}",
  walletName = "{Wallet Name}",
  shortAddress = "{Short Address}",
  referenceId = "{Reference ID}",
  date = "{Date}",
}: DepositCompletedEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>Your deposit is complete. It’s in your {token} balance now.</>}
      rows={[
        { label: "Type", value: "Deposit" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "From", value: `${walletName} ${shortAddress}` },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Completed" },
        { label: "Date", value: date },
      ]}
    />
  );
}

DepositCompletedEmail.PreviewProps = {} satisfies DepositCompletedEmailProps;
