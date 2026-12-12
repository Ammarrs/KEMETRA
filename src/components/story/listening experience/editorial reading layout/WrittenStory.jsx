import { useStory } from "../../../../context/story/StoryContext";


const WrittenStory = () => {
  const { story, loading, error } = useStory();

  const paragraphs = story?.story_content
    ? story.story_content.split(/\n\s*\n/).filter(Boolean)
    : [];

  if (loading) {
    return <p className="text-muted-foreground">Loading story...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <div>
      <article className="min-w-0">
        <div className="mb-9">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Look beyond the silhouette
          </p>

          <h2 className="mb-5 font-display text-[30px] font-semibold leading-tight tracking-tight text-foreground sm:text-[32px]">
            The story, in words.
          </h2>

          <div className="space-y-5 text-[16px] leading-[1.75] text-muted-foreground sm:text-[17px]">
            {paragraphs.length > 0 ? (
              paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))
            ) : (
              <p>No story content available.</p>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};

export default WrittenStory;
