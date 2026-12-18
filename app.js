// Richest Babylonian — local treasury data and community interactions
import { getFirebaseComments } from "./firebase-comments.js";

export const POSTS = [
  {
    id: "illusion-of-hard-work",
    tag: "Essay · Work & Wealth",
    tagClass: "tag-wealth",
    tagEmoji: "◈",
    title: "The Illusion of Hard Work: Why Effort Alone Doesn't Guarantee Success",
    excerpt: "A personal reflection on The Richest Man in Babylon, overwork, deliberate practice, Capital Aid, and learning to direct effort toward real progress.",
    cover: "images/babylon-national-geographic.png",
    coverCaption: `Babylon dominated by the Etemenanki ziggurat, as it may have appeared in the sixth century BCE. Rendering by Jean-Claude Golvin, Museum of Ancient Arles; published by <a href="https://www.nationalgeographic.com/history/article/ancient-babylon-hammurabi-code" target="_blank" rel="noopener noreferrer">National Geographic</a>.`,
    author: "Kanuck, Son of Shah",
    authorInitials: "KS",
    date: "Friday, December 18, 2026",
    readTime: "7 min read",
    featured: true,
    content: `
      <h2>The City of Gold and the Meaning of Success</h2>
      <p>Thousands of years ago, Babylon was one of the wealthiest and most prosperous cities of the ancient world. Known for its trade, architecture, and immense wealth, it became a fitting setting for George S. Clason's <em>The Richest Man in Babylon</em>. Rather than presenting financial advice through traditional explanations, Clason uses stories about merchants, workers, and wealthy citizens to explore how people build and manage their wealth. Although the book takes place in an ancient civilization, its lessons remain surprisingly relevant today. One of its central messages is that financial success requires more than simply earning money or working hard. It requires knowledge, discipline, and the ability to make thoughtful decisions. This connects to something I have come to recognize in my own life: effort and progress are not always the same thing. Spending hours studying, working on a project, or chasing a long-term goal can create the feeling of productivity without necessarily producing meaningful results. Sometimes, working harder only means repeating the same mistakes for longer.</p>

      <figure class="article-image">
        <img src="images/babylon-hanging-gardens.png" alt="Artist's reconstruction of the Hanging Gardens of Babylon" loading="lazy">
        <figcaption>Artist's rendering of the Hanging Gardens of Babylon. Image via <a href="https://www.britannica.com/place/Babylon-ancient-city-Mesopotamia-Asia/The-ancient-city" target="_blank" rel="noopener noreferrer">Encyclopaedia Britannica, “The Ancient City.”</a></figcaption>
      </figure>

      <h2>Eight Hours of Studying and Still a 64?</h2>
      <p>Early in the book, Bansir expresses his frustration with his life, telling Kobbi, “Working, working, working! Getting nowhere” (Clason 6). Although Bansir is speaking about his financial circumstances in ancient Babylon, his frustration is surprisingly familiar. People can dedicate enormous amounts of time and energy to something while remaining in exactly the same position. I was reminded of this during a conversation with a close friend of mine. We were having one of our rare, hours-long conversations, which usually happen once in a blue moon because we are both incredibly busy and constantly chasing our own goals. At one point, she turned to me and said, “Kanuck, I’m getting pissed. I’m working for almost 8 hours after school, and I’m getting nowhere at all. I got my Chem mark back and I had an absolute shitter. I got a 64.”</p>

      <p>I knew she was intelligent and capable, so hearing that she was spending almost an entire workday studying without seeing results made me question how she was approaching her work. Her problem was not a lack of ambition or effort. If anything, she was putting in too much effort without giving herself enough structure. She would sometimes cram most of her studying into one day, eventually burning herself out. I suggested that instead of constantly adding more hours, she start planning her responsibilities and spreading her work throughout the week. We began with something as simple as making a calendar. Eventually, she started following it religiously and introduced more structured study sessions, including the Pomodoro technique.</p>

      <p>The first improvement I noticed was not a higher Chemistry mark or some dramatic academic transformation. It was much simpler: the eye bags came off. The stress that had previously been written all over her face began to disappear, and she actually had time to spend with friends again. We eventually went a few months without talking much, partly because we were both busy pursuing our own goals. Then, in one of the more unexpected reunions of my summer, I walked into work at Nokia, went to get coffee, and saw her working on the same floor as me, although on a different team. A coworker even asked why some girl had been giving me the “stank face.” I had no idea who she was until I looked back at my desk and recognized her. After that, we reconnected and spent the next two months building an even stronger friendship. Her opportunity at Nokia was not simply the result of changing her study habits, but seeing her again reminded me how much can change when someone learns to manage their effort instead of constantly exhausting themselves.</p>

      <p>Looking back, this experience reflects Bansir's frustration. Working for eight hours does not automatically mean eight hours of progress. Sometimes, the most productive decision is not to work longer, but to recognize that the current approach is not working. The difference between being busy and making progress is often the ability to step back, make a plan, and use your time intentionally.</p>

      <h2>Working Smarter Is Still Working</h2>
      <p>Clason presents a similar idea through Kobbi, who asks Bansir, “Might we not find out how others acquire gold and do as they do?” (6). Instead of accepting their circumstances as permanent, Kobbi recognizes that learning from others could provide a different path forward. His question highlights the importance of looking beyond one's own habits and recognizing that there may be better ways to accomplish something.</p>

      <p>This connects to another lesson I have learned through building Capital Aid, a tutoring nonprofit that connects students with tutors. In its early stages, I spent hours manually sending emails, organizing signups, and matching students with tutors. I was constantly busy, but I had not yet realized how much time could be saved through better systems and automation. As the organization developed, I began recognizing that completing every task manually was not necessarily the best use of my time. Creating more efficient systems allowed me to focus on improving the organization rather than repeatedly completing the same administrative work. It also taught me that building something meaningful requires more than individual effort. Having people who care about the mission, share responsibility, and work toward the same goals makes a significant difference.</p>

      <figure class="article-image">
        <img src="images/capital-aid-volunteers.jpg" alt="Capital Aid founders and volunteers gathered at a community event" loading="lazy">
        <figcaption>Capital Aid's founders with volunteers at a community event, September 2026. Photograph courtesy of Capital Aid.</figcaption>
      </figure>

      <figure class="article-image">
        <img src="images/capital-aid-family-reading.png" alt="A parent and child reading together at a Capital Aid community fair" loading="lazy">
        <figcaption>A family reading together at a Capital Aid nonprofit event. Photograph courtesy of Capital Aid.</figcaption>
      </figure>

      <p>Arkad reinforces the importance of knowledge when he explains, “I found knowledge that enabled me to acquire it” (Clason 25). This idea is especially relevant to how I approach my own future. Since childhood, my answers to the question “What do you want to be when you grow up?” usually involved engineering, banking, or finance, depending on which relative had most recently graduated. I grew up around people who planned their careers carefully, and I developed a habit of thinking years ahead. However, planning does not guarantee that everything will unfold as expected. I originally considered Computer Science more seriously, but changing conditions in the technology job market have led me to reconsider finance and engineering. Having a long-term goal matters, but so does adapting when circumstances change. Knowledge is valuable not only because it helps someone reach a goal, but because it allows them to recognize when that goal or the path toward it needs to change.</p>

      <h2>The Difference Between Being Busy and Getting Somewhere</h2>
      <p>Ultimately, <em>The Richest Man in Babylon</em> reminds me that success is not simply a reward for exhaustion. Hard work, consistency, financial knowledge, effective planning, and the right opportunities all contribute to progress. The book emphasizes personal discipline, but success also depends on circumstances and the people who support us. Someone can work incredibly hard and still struggle if they lack access to the right resources, guidance, or opportunities. This is why I think it is important to look beyond the number of hours someone puts into something and consider whether those hours are actually productive.</p>

      <p>If I could give my Grade 9 self one piece of advice, it would be simple: put the phone away and keep your passion and energy focused on things that actually matter in the long run. It is easy to get caught up in being busy, comparing yourself to others, or spending time on things that offer little value to your future. What matters is finding something you genuinely care about and being willing to commit to it. Clason's stories may be set thousands of years ago, but the lesson remains relevant: working hard is important, but knowing where to direct that effort is what makes it meaningful. After all, there is little point in spending eight hours working toward something if, at the end of the day, you are still getting nowhere.</p>

      <details class="citations-dropdown">
        <summary><span class="citations-summary-title">Works Cited &amp; Image Credits</span><span>▾</span></summary>
        <div class="citations-content">
          <h4>Works Cited</h4>
          <p class="mla-entry">Clason, George S. <em>The Richest Man in Babylon</em>. 1926.</p>
          <p class="mla-entry">Justel Vicente, Daniel. “What Was It Like to Live in Old Babylon?” <em>National Geographic</em>, 25 July 2025, <a href="https://www.nationalgeographic.com/history/article/ancient-babylon-hammurabi-code" target="_blank" rel="noopener noreferrer">nationalgeographic.com/history/article/ancient-babylon-hammurabi-code</a>.</p>
          <p class="mla-entry">“The Ancient City.” <em>Encyclopaedia Britannica</em>, <a href="https://www.britannica.com/place/Babylon-ancient-city-Mesopotamia-Asia/The-ancient-city" target="_blank" rel="noopener noreferrer">britannica.com/place/Babylon-ancient-city-Mesopotamia-Asia/The-ancient-city</a>.</p>
          <h4>Image Credits</h4>
          <p class="mla-entry">Cover image. Jean-Claude Golvin. Rendering of Babylon dominated by the Etemenanki ziggurat, as it may have appeared in the sixth century BCE. Museum of Ancient Arles, via <em>National Geographic</em>, 25 July 2025.</p>
          <p class="mla-entry">Figure 1. Artist's rendering of the Hanging Gardens of Babylon. <em>Encyclopaedia Britannica</em>, “The Ancient City.”</p>
          <p class="mla-entry">Figure 2. Capital Aid founders and volunteers at a community event. Photograph courtesy of Capital Aid, September 2026.</p>
          <p class="mla-entry">Figure 3. Family reading together at a Capital Aid nonprofit event. Photograph courtesy of Capital Aid.</p>
        </div>
      </details>
    `
  }
];

export const REACTIONS = [
  { id: "wisdom", emoji: "🪔", label: "Wisdom" },
  { id: "gold", emoji: "🪙", label: "Golden" },
  { id: "agree", emoji: "🏛️", label: "Agreed" },
  { id: "wealth", emoji: "📜", label: "Inspired" }
];

function safeParse(value, fallback) {
  try { return JSON.parse(value) || fallback; } catch { return fallback; }
}

export function loadReactions(postId) {
  const container = document.getElementById("reactions-row");
  if (!container) return;
  const counts = safeParse(localStorage.getItem(`babylon-reactions-${postId}`), {});
  const mine = localStorage.getItem(`babylon-my-reaction-${postId}`);
  container.innerHTML = REACTIONS.map(r => `
    <button class="reaction-btn ${mine === r.id ? "active" : ""}" data-reaction="${r.id}">
      <span>${r.emoji}</span><strong>${counts[r.id] || 0}</strong><span>${r.label}</span>
    </button>
  `).join("");
  container.querySelectorAll(".reaction-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const reaction = btn.dataset.reaction;
      const previous = localStorage.getItem(`babylon-my-reaction-${postId}`);
      if (previous) counts[previous] = Math.max(0, (counts[previous] || 1) - 1);
      if (previous === reaction) {
        localStorage.removeItem(`babylon-my-reaction-${postId}`);
      } else {
        counts[reaction] = (counts[reaction] || 0) + 1;
        localStorage.setItem(`babylon-my-reaction-${postId}`, reaction);
      }
      localStorage.setItem(`babylon-reactions-${postId}`, JSON.stringify(counts));
      loadReactions(postId);
      showToast(previous === reaction ? "🏛️" : "🪙", previous === reaction ? "Reaction withdrawn" : "Your seal is recorded");
    });
  });
}

export async function loadComments(postId) {
  const list = document.getElementById("comments-list");
  const count = document.getElementById("comment-count");
  if (!list) return false;
  list.innerHTML = `<p class="comments-status">Loading comments…</p>`;

  try {
    const { db, collection, getDocs, limit, orderBy, query } = await getFirebaseComments();
    const commentsQuery = query(
      collection(db, "posts", postId, "comments"),
      orderBy("createdAt", "desc"),
      limit(100)
    );
    const snapshot = await getDocs(commentsQuery);
    const comments = snapshot.docs.map(doc => doc.data());

    if (count) count.textContent = comments.length === 100 ? "100+" : comments.length;
    if (!comments.length) {
      list.innerHTML = `<p class="comments-status">Be the first merchant to inscribe a thought.</p>`;
      return true;
    }

    list.innerHTML = comments.map(comment => {
      const createdAt = comment.createdAt?.toDate?.();
      const time = createdAt
        ? createdAt.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
        : "";
      return `
      <div class="comment-item">
        <div class="comment-top">
          <div class="comment-avatar">${escape(comment.name).slice(0, 2).toUpperCase()}</div>
          <div class="comment-author-wrap">
            <span class="comment-author">${escape(comment.name)}</span>
          </div>
          <span class="comment-time">${escape(time)}</span>
        </div>
        <div class="comment-text">${escape(comment.text)}</div>
      </div>
    `;
    }).join("");
    return true;
  } catch (error) {
    console.error("Could not load comments from Firestore.", error);
    if (count) count.textContent = "—";
    list.innerHTML = `<p class="comments-status comments-error">Comments are unavailable. Check that Firestore is enabled and its rules are published.</p>`;
    showToast("⚠️", "Could not load comments.");
    return false;
  }
}

export async function submitComment(postId, name, text) {
  const cleanName = name?.trim();
  const cleanText = text?.trim();
  if (!cleanName || !cleanText) {
    showToast("⚠️", "The seal requires both name and words.");
    return false;
  }

  try {
    const { db, collection, addDoc, serverTimestamp } = await getFirebaseComments();
    await addDoc(collection(db, "posts", postId, "comments"), {
      name: cleanName,
      text: cleanText,
      createdAt: serverTimestamp()
    });
    const refreshed = await loadComments(postId);
    showToast("🪙", refreshed ? "Your comment is shared." : "Comment posted; reload to refresh the list.");
    return true;
  } catch (error) {
    console.error("Could not submit comment to Firestore.", error);
    showToast("⚠️", "Could not post comment. Check Firestore setup and try again.");
    return false;
  }
}

function escape(value) {
  return String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" })[c]);
}

function showToast(icon, message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.querySelector(".toast-icon").textContent = icon;
  toast.querySelector(".toast-msg").textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 3200);
}
