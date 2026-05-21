import { Expo } from "expo-server-sdk";

export async function GET() {
  const expo = new Expo();

  // The error happens before any network request is made: expo-server-sdk's
  // requestAsync reads require("../package.json") to build its User-Agent.
  await expo.sendPushNotificationsAsync([
    {
      to: "ExponentPushToken[test]",
      title: "Repro",
      body: "This route demonstrates the missing bundled package.json.",
    },
  ]);

  return Response.json({ ok: true });
}
