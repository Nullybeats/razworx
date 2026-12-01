// Thin wrapper around PostHog so components never import the SDK directly.
// Calls made before the SDK finishes loading are queued and flushed on init.

type Props = Record<string, string | number | boolean | string[] | null | undefined>;
type Client = {
  capture: (event: string, props?: Props) => void;
  setPersonProperties: (props: Props) => void;
};

let client: Client | null = null;
const queue: Array<(c: Client) => void> = [];

export function setAnalyticsClient(c: Client) {
  client = c;
  queue.splice(0).forEach((fn) => fn(c));
}

function run(fn: (c: Client) => void) {
  if (client) fn(client);
  else if (queue.length < 200) queue.push(fn);
}

/** Record an event. Never pass names, phone numbers, emails, addresses or free text. */
export function track(event: string, props?: Props) {
  run((c) => c.capture(event, props));
}

/** Attach non-identifying traits (role, property type) to the visitor. */
export function setTraits(props: Props) {
  run((c) => c.setPersonProperties(props));
}
