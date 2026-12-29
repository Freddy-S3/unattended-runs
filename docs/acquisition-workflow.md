# Acquisition workflow

Use this workflow to prepare the next client-acquisition review for A Lazy Engineer. Keep the prospect ledger and generated drafts in a private workspace. The public project repository holds the workflow and its tests.

## One cycle

1. Read the current offer and private contact history. Look for a relevant referral, a potential buyer with a public signal, or an organizer who invites relevant proposals. Record a dated public source and one factual observation for each organization.
2. Record the organization's stable lowercase ID across channels. Use an official business route or an existing referral relationship that is appropriate for the proposed message. Mark the route `verified-for-purpose` after checking that it fits. Examples of channels that require a different route include customer support, job applications, and community rooms that prohibit promotion.
3. Draft one specific question or offer tied to the source. Keep buyer interest and budget unverified until the buyer confirms them. Recheck the source and route before requesting send approval.
4. Run the batch review with the private input and inspect both the review and held sections.

   ```sh
   node tools/acquisition-review.mjs /path/to/private/acquisition-input.json
   ```

5. Present the channel, evidence, and exact copy for review. Sending, follow-ups, booking, invoicing, and spending each require authorization for that action. Record actual external outcomes in private state only after read-back.

Review up to five organizations per cycle. Keep replies, decline reasons, booked conversations, and cleared invoices as separate measures. Refresh the private input from its actual history each cycle. The script has no network or delivery capability and does not update state.

## Private input contract

```json
{
  "asOf": "2026-12-29",
  "history": [{"id": "prior-example", "status": "opted-out"}],
  "candidates": [
    {
      "id": "example.com",
      "name": "Example",
      "kind": "buyer",
      "evidence": {
        "url": "https://example.com/engineering",
        "signal": "An example of the engineering signal to verify.",
        "checkedOn": "2026-12-29"
      },
      "channel": "https://example.com/partnerships",
      "channelStatus": "unverified",
      "draft": "An example review draft."
    }
  ]
}
```

Use `buyer`, `referral`, or `community` for the route type. Recognized prior dispositions are `contacted`, `declined`, `opted-out`, and `paid`. Prior dispositions stay out of new outreach batches. An authorized follow-up can be reviewed separately. When the source was last checked more than 30 days ago, recheck it before the next review.

## Factory verification

Run `$replay acquisition-review` from the project, or `node --test tools/acquisition-review.test.mjs` directly. The replay tests the review boundary and evidence handling. Running it does not dispatch a research cycle.
