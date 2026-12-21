/* Tells Bing (and other IndexNow search engines) that pages changed.
   Run after a production deploy: npm run indexnow
   The key is public by design; it matches public/5b73e03720f3834b47f9d98cbcbb035c.txt. */
const host = "apexvisualsutah.com";
const key = "5b73e03720f3834b47f9d98cbcbb035c";
const xml = await (await fetch(`https://${host}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("No URLs found in the live sitemap");
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`);
if (!res.ok) process.exitCode = 1;
