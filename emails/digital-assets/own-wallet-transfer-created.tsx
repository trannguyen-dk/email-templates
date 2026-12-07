import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.16 · Own wallet transfer created
 * Subject: Withdrawal Request Created
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 5264:42094.
 */
export interface OwnWalletTransferCreatedEmailProps {
  firstName?: string;
  amount?: string;
  token?: string;
  walletName?: string;
  shortAddress?: string;
  fee?: string;
  taskId?: string;
  date?: string;
}

export default function OwnWalletTransferCreatedEmail({
  firstName = "{First Name}",
  amount = "{Amount}",
  token = "{Token}",
  walletName = "{Wallet Name}",
  shortAddress = "{Short Address}",
  fee = "{Fee}",
  taskId = "{Task ID}",
  date = "{Date}",
}: OwnWalletTransferCreatedEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>You sent an own wallet transfer. It needs approval before we send it.</>}
      rows={[
        { label: "Type", value: "Own wallet" },
        { label: "Amount", value: `${amount} ${token}` },
        { label: "To", value: `${walletName} ${shortAddress}` },
        { label: "Fee", value: `${fee} ${token}` },
        { label: "Task ID", value: taskId },
        { label: "Status", value: "Pending" },
        { label: "Date", value: date },
      ]}
    />
  );
}

OwnWalletTransferCreatedEmail.PreviewProps = {} satisfies OwnWalletTransferCreatedEmailProps;
