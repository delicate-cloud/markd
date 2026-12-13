import { marked } from "./lib/marked.esm.js";
//[Your City, State] | [Your Phone Number] | [Your Email Address] | [Your LinkedIn URL]
const notice = '<span style="color: red;">Injected HTML</span></br>';
const markdownString =  `#Heading\n**Bullet 1**Bullet 2`;
const htmlOutput = marked.parse(markdownString);

export default {
  async fetch(request, env, ctx) {
    // You can view your logs in the Observability dashboard
    const url = new URL(request.url);
    console.info({ message: 'Cloudflare Worker received a request!' }); 
    switch (url.pathname) {
      case "/":
        return new Response(`${notice} ${htmlOutput}` ,{
        headers: { "content-type": "text/html;charset=UTF-8" },
        });
      default:
        return new Response('Not Found', { status: 404 });
    }
  }
};
