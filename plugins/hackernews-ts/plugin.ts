type Hit = { objectID: string; title: string; url?: string; author?: string; points: number; num_comments: number };

async function stories(params: Record<string, string | number>): Promise<Hit[]> {
  const response = await fetch("https://hn.algolia.com/api/v1/search", { query: params });
  if (!response.ok) throw new Error(`Hacker News returned HTTP ${response.status}`);
  return (await response.json()).hits.filter((hit: Hit) => hit.title);
}

export async function top({ query }: { query: string }) {
  const q = query.trim();
  const hits = await stories(q ? { query: q, tags: "story", hitsPerPage: 30 } : { tags: "front_page", hitsPerPage: 30 });

  return {
    title: q ? `Results for "${q}"` : "Front Page",
    placeholder: "Search Hacker News…",
    empty: { title: "No stories", icon: "newspaper", message: q ? `No stories matched "${q}".` : "No front-page stories available." },
    items: hits.map((hit) => {
      const comments = `https://news.ycombinator.com/item?id=${hit.objectID}`;
      const url = hit.url || comments;
      return {
        id: hit.objectID,
        title: hit.title,
        subtitle: `${hit.points} pts · ${hit.author ?? "unknown"}`,
        accessory: `${hit.num_comments} comments`,
        icon: "newspaper",
        tint: "amber",
        detail: `# ${hit.title}\n\n- **Author:** ${hit.author ?? "unknown"}\n- **Points:** ${hit.points}\n- **Comments:** ${hit.num_comments}\n- **URL:** ${url}\n- **Discussion:** ${comments}\n`,
        actions: [
          { title: "Open Story", icon: "globe", run: () => open(url) },
          { title: "Open Comments", icon: "bubble.left", run: () => open(comments) },
          { title: "Copy URL", icon: "doc.on.doc", shortcut: "primary+c", run: async () => { await clipboard.copy(url); toast("Copied URL"); } },
        ],
      };
    }),
  };
}

export async function topStory() {
  const [hit] = await stories({ tags: "front_page", hitsPerPage: 1 });
  return { title: "Hacker News", value: hit.title, detail: `${hit.points} pts`, icon: "newspaper", command: "top" };
}
