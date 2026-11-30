import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.18 · Returned: token
 * Subject: Deposit returned - {Reference ID}
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 3919:106147.
 */
export interface DepositReturnedTokenEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  walletName?: string;
  referenceId?: string;
  date?: string;
  /** Per-record link behind the button. */
  url?: string;
}

export default function DepositReturnedTokenEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  walletName = "{Wallet Name}",
  referenceId = "{Reference ID}",
  date = "{Date}",
  url = "{url}",
}: DepositReturnedTokenEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>We sent this token to your approved wallet. A 20.00 USD return fee was taken from your USD account.</>}
      rows={[
        { label: "Type", value: "Deposit" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "To", value: walletName },
        { label: "Reference ID", value: referenceId },
        { label: "Status", value: "Returned to sender" },
        { label: "Date", value: date },
      ]}
      buttonLabel="View transaction"
      url={url}
    />
  );
}

DepositReturnedTokenEmail.PreviewProps = {} satisfies DepositReturnedTokenEmailProps;
