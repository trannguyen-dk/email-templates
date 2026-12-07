import { Text } from "@react-email/components";

import { Block, EmailLayout, paragraph, paragraphDark } from "./layout.js";
import { Table, type Row } from "./table.js";

/**
 * Body shared by every Digital assets notification email: greeting, one
 * intro paragraph, the case-details card, an optional note and the
 * "DK Bank Support Team" sign-off. No status icon, no button and no
 * support line: the frames carry none.
 *
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" (3936:425598),
 * email frames 7.2–7.24. Every block sits in one 16px column.
 *
 * The footer is the digital asset entity's: its note gives the 8888 phone
 * number before the support address, and its legal block names the Gelephu
 * registration rather than the DK Bank one.
 */
export const DIGITAL_ASSET_LEGAL_LINES = [
  "Registration no. C1582655I",
  "Choego Building, GT1-1791, Phendey str. Gelephu Mindfulness City, Bhutan",
] as const;

export const DIGITAL_ASSET_SUPPORT_PHONE = "8888";

export interface DigitalAssetEmailProps {
  firstName: string;
  /** The paragraph between the greeting and the card. */
  intro: React.ReactNode;
  rows: readonly Row[];
  /** Optional paragraph between the card and the sign-off (7.15 only). */
  note?: React.ReactNode;
}

export function DigitalAssetEmail({ firstName, intro, rows, note }: DigitalAssetEmailProps) {
  return (
    <EmailLayout
      footer={{ supportPhone: DIGITAL_ASSET_SUPPORT_PHONE, legalLines: DIGITAL_ASSET_LEGAL_LINES }}
    >
      <Text style={{ ...paragraph, marginTop: 16 }}>Hi {firstName},</Text>

      <Text style={{ ...paragraph, marginTop: 16 }}>{intro}</Text>

      <Block paddingTop={16}>
        <Table rows={rows} />
      </Block>

      {note ? <Text style={{ ...paragraph, marginTop: 16 }}>{note}</Text> : null}

      <Text style={{ ...paragraphDark, marginTop: 16 }}>Best regards,</Text>
      <Text style={{ ...paragraphDark, fontWeight: 600, marginTop: 2 }}>DK Bank Support Team</Text>
    </EmailLayout>
  );
}
