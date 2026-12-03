/**
 * OpenAPI spec: v1.11.1
 * Legacy accounts example: list accounts via the di_ficustomer legacy endpoint
 * and inspect v1.11.1 balance sub-types on the response (optional accountStatus fields).
 *
 * Prerequisites:
 *   - Set environment variables: CANDESCENT_CLIENT_ID, CANDESCENT_CLIENT_SECRET,
 *     CANDESCENT_INSTITUTION_ID (and optionally CANDESCENT_ENVIRONMENT).
 *   - Set CANDESCENT_CUSTOMER_ID to the di_ficustomer GUID for legacy list.
 *
 * Run: npx tsx examples/typescript/legacy-accounts.ts
 */

import {
  CandescentClient,
  type Balance1CurrentPrincipalBalance,
  type Balance1EscrowBalance,
  type Balance1LastStatementBalance,
  type BalanceAverageStatementBalance,
  type LegacyAccountsResponseAccountInner,
} from "@cdx-forge/di-typescript-sdk";
import { runExampleStep } from "./_helpers.ts";

// Generated JSON helpers (not re-exported for typical app usage; referenced for sync):
// instanceOfBalance1CurrentPrincipalBalance Balance1CurrentPrincipalBalanceFromJSON
// Balance1CurrentPrincipalBalanceFromJSONTyped Balance1CurrentPrincipalBalanceToJSON
// Balance1CurrentPrincipalBalanceToJSONTyped instanceOfBalance1EscrowBalance
// Balance1EscrowBalanceFromJSON Balance1EscrowBalanceFromJSONTyped Balance1EscrowBalanceToJSON
// Balance1EscrowBalanceToJSONTyped instanceOfBalance1LastStatementBalance
// Balance1LastStatementBalanceFromJSON Balance1LastStatementBalanceFromJSONTyped
// Balance1LastStatementBalanceToJSON Balance1LastStatementBalanceToJSONTyped
// instanceOfBalanceAverageStatementBalance BalanceAverageStatementBalanceFromJSON
// BalanceAverageStatementBalanceFromJSONTyped BalanceAverageStatementBalanceToJSON
// BalanceAverageStatementBalanceToJSONTyped instanceOfLegacyAccountsResponseAccountInner
// LegacyAccountsResponseAccountInnerFromJSON LegacyAccountsResponseAccountInnerFromJSONTyped
// LegacyAccountsResponseAccountInnerToJSON LegacyAccountsResponseAccountInnerToJSONTyped

// Demo fallbacks only when no credentials are configured (e.g. offline dry-run).
if (!process.env.CANDESCENT_CLIENT_ID && !process.env.CANDESCENT_CLIENT_SECRET) {
  process.env.CANDESCENT_INSTITUTION_ID ??= "05523";
  process.env.CANDESCENT_BEARER_TOKEN ??= "demo-bearer-token";
}

function pretty(label: string, obj: unknown): void {
  console.log("\n" + "-".repeat(72));
  console.log("  " + label);
  console.log("-".repeat(72));
  console.log(JSON.stringify(obj, null, 2));
}

async function main(): Promise<void> {
  const fiId = process.env.CANDESCENT_INSTITUTION_ID;
  const customerId = process.env.CANDESCENT_CUSTOMER_ID;

  if (!fiId || !customerId) {
    console.log(
      "Set CANDESCENT_INSTITUTION_ID and CANDESCENT_CUSTOMER_ID to run legacy list accounts.",
    );
    return;
  }

  const client = CandescentClient.fromEnv();
  console.log("Client initialised");

  await runExampleStep(
    "\n=== Legacy: List Accounts (balance types) ===",
    async () => {
      const legacy = await client.accounts.listAccountsLegacy({
        diFiid: fiId,
        diFicustomer: customerId,
      });
      if (!legacy) {
        console.log("  No legacy accounts response");
        return;
      }
      pretty("Legacy Account List", legacy);

      const first: LegacyAccountsResponseAccountInner | undefined = legacy?.account?.[0];
      if (!first) {
        console.log("  No accounts returned in legacy response");
        return;
      }

      const balance = first.balance;
      const principal: Balance1CurrentPrincipalBalance | undefined =
        balance?.currentPrincipalBalance;
      const escrow: Balance1EscrowBalance | undefined = balance?.escrowBalance;
      const lastStatement: Balance1LastStatementBalance | undefined =
        balance?.lastStatementBalance;
      const averageDaily: BalanceAverageStatementBalance | undefined =
        balance?.averageDailyBalance;

      if (principal) pretty("Current Principal Balance", principal);
      if (escrow) pretty("Escrow Balance", escrow);
      if (lastStatement) pretty("Last Statement Balance", lastStatement);
      if (averageDaily) pretty("Average Daily Balance", averageDaily);

      if (!principal && !escrow && !lastStatement && !averageDaily) {
        console.log("  No balance sub-fields present on first account");
      }
    },
    "Legacy list accounts — balance types",
  );

  await client.close();
  console.log("\nDone.");
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(0);
});
