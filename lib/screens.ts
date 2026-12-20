export const screens = {
  home: "NIMCOS app home screen with the balance card, quick actions for transfer, airtime, data and electricity, and recent transactions",
  welcome: "NIMCOS app welcome screen with the line Cleared for more and a button to open an account",
  verify: "Onboarding step asking for a BVN or NIN to confirm who you are",
  "face-check": "Face check instructions: find good light, take off glasses and hold the phone at eye level",
  "account-ready": "Confirmation that your savings account is ready, showing the new 10-digit account number",
  send: "Send screen with options to pay a NIMCOS account or another bank, and a list of recent recipients",
  recipient: "Transfer screen showing the verified name of the account holder before you send",
  sent: "Transfer receipt marked Sent, with a Cleared stamp and the transaction reference",
  airtime: "Airtime purchase screen with saved numbers, network selection and quick amounts",
  "electricity-token": "Electricity payment confirmation showing the prepaid meter token with copy and share buttons",
  save: "Save screen showing total savings and progress on goals like school fees and a new phone",
  goal: "School fees savings goal at 30 percent, with monthly auto-save details",
  security: "Security settings: Face ID, hide balance, change passcode and PIN, and trusted devices",
  devices: "Trusted devices list showing every phone signed in to the account",
  limits: "Account limits screen showing daily sending and receiving limits by tier",
  transactions: "Transactions list grouped by day, with filters for money in, money out and failed",
  receipt: "Shareable transaction receipt that masks account numbers and never shows a balance",
  chat: "In-app chat with NIMCOS support about an electricity token",
  notifications: "Notifications list with money received, new sign-ins and payments",
} as const;

export type ScreenName = keyof typeof screens;

export const SCREEN_WIDTH = 720;
export const SCREEN_HEIGHT = 1571;
