
import StoryAudioDock from "./listening experience/StoryAudioDock";
import EditorialReadingLayout from "./listening experience/EditorialReadingLayout";
import ExpandedNarrationTranscript from "./listening experience/ExpandedNarrationTranscript";
import { useStory } from "../../context/story/StoryContext";

const ListeningExperience = () => {
  const { story } = useStory();

  const title = story?.story_title || "";

  return (
    <div>
      <StoryAudioDock
        audioSrc="/audio/giza_narration.mp3"
        title={title}
        coverSrc={story?.story_cover?.image_url}
      />

      <EditorialReadingLayout />

      <ExpandedNarrationTranscript />
    </div>
  );
};

export default ListeningExperience;
