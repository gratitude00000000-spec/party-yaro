import { createManagementClient } from 'microcms-js-sdk';
import { readFileSync } from 'fs';

const c = createManagementClient({
  serviceDomain: 'party-yarou',
  apiKey: process.env.MICROCMS_API_KEY  // .env.local にのみ記載。Gitには入れない
});
const file = readFileSync('/Users/user/Desktop/AI marketing/07_PYHP/提携店舗使用写真/IMG_7255.JPG');
const blob = new Blob([file], { type: 'image/jpeg' });
const result = await c.uploadMedia({ data: blob, name: 'okinawa-group-charter-party-venue-eyecatch.jpg' });
console.log(result.url);
