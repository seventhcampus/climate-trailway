/* The "page not found" page (404.html).
   Old addresses for the legal pages (/terms, /privacy, /accessibility)
   forward to where they live now, using the owner's links from the
   Seventh Campus core. Every other page gets the shared footer. */
import { OWNER, PROJECTS, renderSiteFoot } from "./seventhcampus-core.js";

const here = location.pathname.replace(/\/+$/, "");
const moved = OWNER.links.find(l => new URL(l.url).pathname === here);
if (moved) location.replace(moved.url);
else renderSiteFoot(document.getElementById("siteFoot"), "", { name: PROJECTS.trailway.name });
