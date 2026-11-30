import { Text } from "@react-email/components";

import { Button } from "./button.js";
import {
  Block,
  EmailLayout,
  SUPPORT_EMAIL,
  inlineLink,
  paragraph,
  paragraphDark,
} from "./layout.js";
import { Table, type Row } from "./table.js";

/**
 * Body shared by every Digital assets notification email: greeting, one
 * intro paragraph, the case-details card, an optional note, the CTA, the
 * support line and the "DK Bank Support Team" sign-off. No status icon.
 *
 * Figma: Phoenix › Full Crypto Build › "7 · Notifications" › Lane · Email
 * (3936:433985), frames 7.2–7.20. Each email repeats its bell item's words.
 *
 * The legal block is the shared DK Bank one: the frame's "[Registration no. of
 * the digital asset entity]" / "[Registered address]" placeholders resolve to
 * the same entity as every other email.
 *
 * The frames set every block in one 16px column, so the pill sits straight in
 * it (`Button spacing={16}`) rather than in the DK.Notif 20px action row.
 */
export interface DigitalAssetEmailProps {
  firstName: string;
  /** The paragraph between the greeting and the card. */
  intro: React.ReactNode;
  rows: readonly Row[];
  /** Optional paragraph between the card and the button (7.20 only). */
  note?: React.ReactNode;
  buttonLabel: string;
  url: string;
}

export function DigitalAssetEmail({
  firstName,
  intro,
  rows,
  note,
  buttonLabel,
  url,
}: DigitalAssetEmailProps) {
  return (
    <EmailLayout>
      <Text style={{ ...paragraph, marginTop: 16 }}>Hi {firstName},</Text>

      <Text style={{ ...paragraph, marginTop: 16 }}>{intro}</Text>

      <Block paddingTop={16}>
        <Table rows={rows} />
      </Block>

      {note ? <Text style={{ ...paragraph, marginTop: 16 }}>{note}</Text> : null}

      <Button href={url} spacing={16}>
        {buttonLabel}
      </Button>

      <Text style={{ ...paragraph, marginTop: 0 }}>
        For assistance, please contact DK Bank support at 8888 or email{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} style={inlineLink}>
          {SUPPORT_EMAIL}
        </a>
        .
        <br />
        Thank you for banking with us.
      </Text>

      <Text style={{ ...paragraphDark, marginTop: 16 }}>Best regards,</Text>
      <Text style={{ ...paragraphDark, fontWeight: 600, marginTop: 2 }}>DK Bank Support Team</Text>
    </EmailLayout>
  );
}
