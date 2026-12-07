import { DigitalAssetEmail } from "../../components/digital-asset-email.js";

/**
 * 7.23 · More information needed
 * Subject: Action Required: Additional Information Needed
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › node 5099:41919.
 */
export interface MoreInformationNeededEmailProps {
  firstName?: string;
  walletName?: string;
  shortAddress?: string;
  network?: string;
  date?: string;
}

export default function MoreInformationNeededEmail({
  firstName = "{First Name}",
  walletName = "{Wallet Name}",
  shortAddress = "{Short Address}",
  network = "{Network}",
  date = "{Date}",
}: MoreInformationNeededEmailProps) {
  return (
    <DigitalAssetEmail
      firstName={firstName}
      intro={<>We need more information about your wallet. Our team will email you the details soon. You don’t need to do anything until then.</>}
      rows={[
        { label: "Wallet", value: `${walletName} ${shortAddress}` },
        { label: "Network", value: network },
        { label: "Date", value: date },
      ]}
    />
  );
}

MoreInformationNeededEmail.PreviewProps = {} satisfies MoreInformationNeededEmailProps;
