import { Composition } from "remotion";
import { AIWebsiteShort } from "./AIWebsiteShort";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AIWebsiteShort"
        component={AIWebsiteShort}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
