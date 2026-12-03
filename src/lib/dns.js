// The DNS records every author adds to connect their own domain. Same for everyone.
// If GoHighLevel ever changes them, edit them here only.
export const DNS_RECORDS = [
  { type: 'A', host: '@', value: '162.159.140.166', note: 'Points your main domain (yourname.com)' },
  { type: 'CNAME', host: 'www', value: 'sites.ludicrous.cloud', note: 'Points www.yourname.com' },
]

const common = [
  'Delete any old A or CNAME record that uses the same host (@ or www). A host can only point to one place.',
  'Do not change MX or TXT records. Those are for your email and must stay as they are.',
]

// Step-by-step guides, one per registrar.
export const GUIDES = [
  {
    id: 'namecheap',
    name: 'Namecheap',
    steps: [
      'Sign in to Namecheap and open Domain List from the left menu.',
      'Click Manage next to your domain.',
      'Open the Advanced DNS tab.',
      'In Host Records, delete any existing A Record or CNAME Record for @ and www (the trash icon).',
      'Click Add New Record. Choose A Record, Host: @, Value: 162.159.140.166, TTL: Automatic. Click the green tick to save.',
      'Click Add New Record again. Choose CNAME Record, Host: www, Value: sites.ludicrous.cloud, TTL: Automatic. Save it with the green tick.',
      'Make sure Nameservers (Domain tab) is set to Namecheap BasicDNS. If it points to another provider, add the records there instead.',
    ],
  },
  {
    id: 'godaddy',
    name: 'GoDaddy',
    steps: [
      'Sign in to GoDaddy and open My Products.',
      'Find your domain and click DNS (or Manage DNS).',
      'In the DNS Records table, delete any existing A record with Name @ and any CNAME with Name www. If you see a "Parked" A record, delete it too.',
      'Click Add New Record. Type: A, Name: @, Value: 162.159.140.166, TTL: 1 Hour. Click Save.',
      'Click Add New Record. Type: CNAME, Name: www, Value: sites.ludicrous.cloud, TTL: 1 Hour. Click Save.',
      'If GoDaddy shows a forwarding record on the domain, remove it (Domain Settings, Forwarding), because it blocks the connection.',
    ],
  },
  {
    id: 'hostinger',
    name: 'Hostinger',
    steps: [
      'Sign in to Hostinger hPanel and open Domains, then click Manage next to your domain.',
      'In the left menu choose DNS / Nameservers, then the DNS records tab.',
      'Find any existing A record for @ and any CNAME for www. Delete them (the trash icon).',
      'In Add Record choose Type A, Name: @, Points to: 162.159.140.166, TTL: 14400. Click Add Record.',
      'Add another record. Type CNAME, Name: www, Target: sites.ludicrous.cloud, TTL: 14400. Click Add Record.',
      'Your nameservers must be Hostinger\'s own (ns1.dns-parking.com and ns2.dns-parking.com). If they point elsewhere, edit the records at that provider.',
    ],
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare',
    steps: [
      'Sign in to Cloudflare, choose your domain, then open DNS, then Records.',
      'Delete any existing A or CNAME record for @ and www.',
      'Click Add record. Type: A, Name: @, IPv4 address: 162.159.140.166. Set Proxy status to DNS only (grey cloud). Save.',
      'Click Add record. Type: CNAME, Name: www, Target: sites.ludicrous.cloud. Set Proxy status to DNS only (grey cloud). Save.',
      'Keep both records on DNS only. An orange cloud can stop the connection from verifying.',
    ],
  },
  {
    id: 'squarespace',
    name: 'Squarespace / Google Domains',
    steps: [
      'Sign in at account.squarespace.com and open Domains, then click your domain.',
      'Open DNS Settings, then DNS records.',
      'Delete any existing A record for @ and any CNAME for www (use the three dots, then Delete).',
      'Click Add record. Type A, Host: @, Data: 162.159.140.166. Save.',
      'Click Add record. Type CNAME, Host: www, Data: sites.ludicrous.cloud. Save.',
    ],
  },
  {
    id: 'bluehost',
    name: 'Bluehost',
    steps: [
      'Sign in to Bluehost and open Domains in the left menu.',
      'Click the three dots (or Manage) next to your domain, then open the DNS tab.',
      'Under A (Host) Record, edit the record with Host @ and set Points to 162.159.140.166. Save.',
      'Under CNAME, edit the record with Host www and set Points to sites.ludicrous.cloud. Save.',
      'If a record does not exist, use Add Record with the same values.',
    ],
  },
  {
    id: 'porkbun',
    name: 'Porkbun',
    steps: [
      'Sign in to Porkbun, open Domain Management and click DNS next to your domain.',
      'Delete any existing A or CNAME record for @ and www (the X icon).',
      'In the form at the top choose Type A, leave Host empty (this means @), Answer: 162.159.140.166. Click Add.',
      'Choose Type CNAME, Host: www, Answer: sites.ludicrous.cloud. Click Add.',
    ],
  },
  {
    id: 'other',
    name: 'Another provider',
    steps: [
      'Sign in to the company where you bought your domain (the registrar).',
      'Find the DNS settings. It may be called DNS, DNS Management, Advanced DNS or Zone Editor.',
      'Delete any existing A or CNAME record for @ (or your bare domain) and for www.',
      'Add an A record: Host/Name @ (or leave blank), Value/Points to 162.159.140.166.',
      'Add a CNAME record: Host/Name www, Value/Target sites.ludicrous.cloud.',
      'Save. If you get stuck, email us your provider name and we will send exact steps.',
    ],
  },
]

export const GUIDE_NOTES = [
  ...common,
  'DNS changes usually work within 5 to 30 minutes, but can take up to 48 hours.',
  'Using a subdomain like books.yourname.com instead? Add one CNAME record: Host books, Value sites.ludicrous.cloud. No A record is needed.',
]
