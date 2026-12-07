import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.13 · Returned: token
 * Subject: Digital Asset Deposit Returned
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:106147.
 */
export interface DepositReturnedTokenEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  walletName?: string;
  shortAddress?: string;
  referenceId?: string;
  date?: string;
}

export default function DepositReturnedTokenEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  walletName = "{Wallet Name}",
  shortAddress = "{Short Address}",
  referenceId = "{Reference ID}",
  date = "{Date}",
}: DepositReturnedTokenEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>We sent this token to your approved wallet. A 20.00 USD return fee was taken from your USD account.</>}
      rows={[
        { label: "Type", value: "Deposit" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "To", value: `${walletName} ${shortAddress}` },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Returned to sender" },
        { label: "Date", value: date },
      ]}
    />
  );
}

DepositReturnedTokenEmail.PreviewProps = {} satisfies DepositReturnedTokenEmailProps;
